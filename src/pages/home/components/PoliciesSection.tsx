import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { policyGroups } from "@/mocks/websitePolicies";

export default function PoliciesSection() {
  const { hash, key } = useLocation();

  // Open and scroll to a policy when linked directly, e.g. /#privacy-policy
  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    if (!(target instanceof HTMLDetailsElement)) return;
    target.open = true;
    target.scrollIntoView({ block: "start" });
  }, [hash, key]);

  return (
    <section className="py-20 bg-[#faf9f7]" id="policies">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="mb-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-500 mb-3">Good to Know</p>
          <h2 className="text-4xl md:text-5xl font-black text-[#0f1c19] leading-tight">Website Policies</h2>
        </div>

        <div className="space-y-12">
          {policyGroups.map((group) => (
            <div key={group.num} className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-12">
              <h3 className="text-[#0f1c19] font-bold text-lg lg:pt-4">
                {group.num}. {group.title}
              </h3>
              <div className="lg:col-span-2 border-t border-gray-200">
                {group.policies.map((policy) => (
                  <details key={policy.id} id={policy.id} className="group border-b border-gray-200 scroll-mt-32">
                    <summary className="flex items-center gap-4 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                      <span className="text-xs font-semibold text-gray-500 w-6 flex-shrink-0">{policy.num}</span>
                      <span className="flex-1 text-[#0f1c19] font-semibold text-sm">{policy.title}</span>
                      <i className="ri-arrow-down-s-line text-xl text-gray-500 transition-transform group-open:rotate-180"></i>
                    </summary>
                    <div className="pb-6 pl-10 pr-4 space-y-3 text-gray-600 text-sm leading-relaxed">
                      {policy.paragraphs.map((text) => (
                        <p key={text}>{text}</p>
                      ))}
                      {policy.bullets && (
                        <ul className="list-disc pl-5 space-y-1.5">
                          {policy.bullets.map((text) => (
                            <li key={text}>{text}</li>
                          ))}
                        </ul>
                      )}
                      {policy.links && (
                        <div className="flex flex-wrap gap-x-6 gap-y-2">
                          {policy.links.map((link) => (
                            <a
                              key={link.href}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#1a2e2a] font-semibold underline underline-offset-4"
                            >
                              {link.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
