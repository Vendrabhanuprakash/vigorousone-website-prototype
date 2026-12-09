import { useMemo, useState } from 'react';
import { ArrowUpRight, Briefcase, ChevronDown, Search } from 'lucide-react';
import {
  CAREER_LISTINGS,
  CAREERS_CONTENT,
  type CareerListing,
} from '../data/vigorousOneContent';

type TabMode = 'all' | 'jobs' | 'internships';

export function CareersSection() {
  const [tabMode, setTabMode] = useState<TabMode>('all');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const departments = useMemo(() => {
    const unique = Array.from(new Set(CAREER_LISTINGS.map((c) => c.department)));
    return ['All', ...unique];
  }, []);

  const filteredListings = useMemo(() => {
    if (tabMode === 'jobs') return [];
    const q = searchQuery.trim().toLowerCase();
    return CAREER_LISTINGS.filter((item) => {
      const matchesDept =
        selectedDepartment === 'All' || item.department === selectedDepartment;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.department.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesDept && matchesQuery;
    });
  }, [tabMode, selectedDepartment, searchQuery]);

  const internshipCount = CAREER_LISTINGS.filter((l) => l.type === 'Internship').length;
  const jobCount = CAREER_LISTINGS.filter((l) => l.type === 'Job').length;

  return (
    <section
      id="careers"
      className="scroll-mt-16 py-16 md:py-24 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-8 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-[#0052CC] uppercase tracking-[0.14em] text-xs font-semibold mb-3">
              {CAREERS_CONTENT.eyebrow}
            </p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-[#0B0F14] leading-tight mb-3">
              {CAREERS_CONTENT.headline}
            </h2>
            <p className="text-[#475569] text-base leading-relaxed">
              {CAREERS_CONTENT.description}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Career opportunity types"
            className="inline-flex items-center gap-1 p-1 bg-[#F6F8FA] rounded-lg border border-slate-200 self-start lg:self-auto"
          >
            {(
              [
                { id: 'all', label: `All (${CAREER_LISTINGS.length})` },
                { id: 'jobs', label: `Jobs (${jobCount})` },
                { id: 'internships', label: `Internships (${internshipCount})` },
              ] as { id: TabMode; label: string }[]
            ).map((tab) => {
              const isSelected = tabMode === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setTabMode(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer ${
                    isSelected
                      ? 'bg-[#0B0F14] text-white'
                      : 'text-[#475569] hover:text-[#0B0F14]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {tabMode !== 'jobs' && (
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap items-center gap-1.5">
              {departments.map((dept) => {
                const isActive = selectedDepartment === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedDepartment(dept)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 min-h-[34px] cursor-pointer ${
                      isActive
                        ? 'bg-[#0052CC] text-white border-[#0052CC]'
                        : 'bg-[#F6F8FA] text-[#475569] border-slate-200 hover:border-[#0052CC]/40 hover:text-[#0B0F14]'
                    }`}
                  >
                    {dept}
                  </button>
                );
              })}
            </div>

            <div className="relative md:w-64 shrink-0">
              <Search
                className="w-4 h-4 text-[#475569] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search roles..."
                aria-label="Search career listings"
                className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-[#0B0F14] placeholder:text-slate-400 focus:border-[#0052CC] focus:outline-none min-h-[40px]"
              />
            </div>
          </div>
        )}

        {tabMode === 'jobs' ? (
          <div className="bg-[#F6F8FA] border border-slate-200 rounded-xl p-10 text-center">
            <Briefcase className="w-8 h-8 text-[#0052CC] mx-auto mb-3" aria-hidden="true" />
            <h3 className="font-heading font-semibold text-lg text-[#0B0F14] mb-2">
              No Full-Time Job Openings Listed Currently
            </h3>
            <p className="text-sm text-[#475569] max-w-lg mx-auto mb-5">
              VigorousONE currently lists 9 active internship opportunities across Technology,
              Governance, Policy &amp; Research, Marketing, HR, and Strategy.
            </p>
            <button
              type="button"
              onClick={() => setTabMode('internships')}
              className="px-5 py-2.5 text-xs font-semibold bg-[#0052CC] text-white rounded-lg hover:bg-[#0041A3] transition-colors cursor-pointer"
            >
              View Internships ({internshipCount})
            </button>
          </div>
        ) : filteredListings.length === 0 ? (
          <div className="bg-[#F6F8FA] border border-slate-200 rounded-xl p-10 text-center">
            <p className="font-heading font-semibold text-base text-[#0B0F14] mb-1">
              No matching roles found
            </p>
            <p className="text-sm text-[#475569] mb-4">
              Adjust your department filter or search term to view available internships.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedDepartment('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#0052CC] rounded-lg hover:bg-[#0041A3] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden">
            {filteredListings.map((listing: CareerListing) => {
              const isExpanded = expandedId === listing.id;
              return (
                <article
                  key={listing.id}
                  className="p-6 sm:p-7 transition-colors hover:bg-[#F6F8FA]/70"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-xs font-medium text-[#475569] mb-1.5">
                        <span className="font-semibold text-[#0F766E]">{listing.type}</span>
                        <span aria-hidden="true">·</span>
                        <span>{listing.department}</span>
                      </div>
                      <h3 className="font-heading font-semibold text-lg text-[#0B0F14]">
                        {listing.title}
                      </h3>
                      <p className="text-sm text-[#475569] mt-1.5 leading-relaxed max-w-3xl">
                        {listing.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => setExpandedId(isExpanded ? null : listing.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0B0F14] border border-slate-300 rounded-lg hover:bg-[#F6F8FA] transition-colors min-h-[40px] cursor-pointer"
                      >
                        <span>{isExpanded ? 'Hide Details' : 'Details'}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-150 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <a
                        href={listing.mailtoHref}
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#0052CC] text-white rounded-lg hover:bg-[#0041A3] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                      >
                        <span>Apply</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-slate-200 text-sm text-[#475569] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <p>
                        To apply, send your CV to{' '}
                        <a
                          href={listing.mailtoHref}
                          className="font-semibold text-[#0052CC] underline hover:text-[#0041A3]"
                        >
                          {listing.applyEmail}
                        </a>
                      </p>
                      <span className="text-xs text-[#475569]">
                        Verified VigorousONE application address
                      </span>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
