# Site Audit: Minnesota Anesthesia Services
**Live URL:** https://www.anesthesiaservicesmn.com/
**Audit Date:** 2026-06-23
**Platform:** WordPress (Rank Math SEO plugin confirmed via sitemap; wp-content image URLs)
**Sister Sites:** https://www.anesthesiaserviceswi.com/ (Wisconsin) | https://virginiaanesthesiaservices.com/ (Virginia)

---

## HOW TO UPDATE THIS DOCUMENT
This audit was generated via WebFetch. When you begin the rebuild:
1. After each section is rebuilt, note what changed under the relevant section with a `[REBUILT]` tag.
2. If new content is discovered on the live site, add it under the appropriate section.
3. When design decisions deviate from the original, document the reason under a `## Rebuild Decisions` heading at the bottom.
4. Mark the overall status at the top: `Status: AUDITED | IN PROGRESS | COMPLETE`

**Status: AUDITED**

---

## 1. Business Information

| Field | Value |
|---|---|
| Business Name | Minnesota Anesthesia Services |
| Tagline | Providing the People of Minnesota with Exceptional Anesthesia Care |
| Address | 331 2nd Avenue South Suite 400, Minneapolis, Minnesota 55401 |
| Phone | +1-612-642-2580 |
| Email | info@anesthesiaservicesmn.com |
| Social — Facebook | (profile URL not confirmed — generic facebook.com) |
| Social — Twitter | (profile URL not confirmed — generic twitter.com) |
| Social — LinkedIn | (profile URL not confirmed — generic linkedin.com) |
| Copyright | © Minnesota Anesthesia Services 2026 |

---

## 2. Site Structure & Pages

### Pages That Exist
| URL | Status | Notes |
|---|---|---|
| `/` | ✅ Live | Homepage — About Us, Services, and Contact are anchor sections on this single page |
| `/blog/` | ✅ Live | Blog index, 36 posts going back to July 2023 |
| `/[slug]/` | ✅ Live | Individual blog posts live at root level (not under /blog/) |
| `/privacy-policy/` | ✅ Live | Standalone privacy policy page |

### Pages That Return 404
| URL | Notes |
|---|---|
| `/about/`, `/about-us/` | Content is an anchor section on the homepage |
| `/services/`, `/our-services/` | Content is an anchor section on the homepage |
| `/contact/`, `/contact-us/` | Content is an anchor section on the homepage |

### Navigation Structure
Navigation items are not explicitly extracted, but based on homepage anchor structure, likely:
1. **Home** — links to `/`
2. **About Us** — anchor on homepage
3. **Services / How Can We Help** — anchor on homepage
4. **Blog** — links to `/blog/`
5. **Contact Us** — anchor on homepage

⚠️ **TO CONFIRM:** Open live site in browser to verify exact nav labels and order.

---

## 3. Homepage Sections (Top to Bottom)

### 3.1 Hero / Banner
- **Headline:** "MINNESOTA ANESTHESIA SERVICES" (styled in mixed case — "mINNESOTA aNESTHESIA SERVICES" on the live site, likely a design choice with alternating caps)
- **Subheadline / Tagline:** "Providing the People of Minnesota with Exceptional Anesthesia Care"
- **Background Image:** Full-width laparoscopic surgery photo — two surgeons in OR in scrubs/gowns performing a minimally invasive abdominal procedure; clinical whites and blues, Getty Images stock photo
- **Image URL:** `https://www.anesthesiaservicesmn.com/wp-content/uploads/2023/02/Laparoscopic-Surgery-scaled.jpg` (2560×1708px full res)
- **Layout:** Full-bleed hero image with text overlay

### 3.2 About Section
- **Heading:** *(exact heading not confirmed — likely "About Us")*
- **Body Copy (inferred from schema/extraction):**
> Organization has experienced leadership focused on "perioperative care and administrative management." Their goal is to "enhance the perioperative encounter for our patients, their loved ones, and our surgical associates."

⚠️ **TO CONFIRM:** Full verbatim copy — fetch homepage raw HTML in browser DevTools.

### 3.3 Services Section — "How Can We Help"
Four service blocks, each with a heading and paragraph:

**1. Our Anesthesiologists and CRNAs**
> Qualified, board-certified anesthesia professionals sourced through a "rigorous screening process" and subject to regular performance reviews.

**2. Scheduling**
> Committed to meeting "scheduling requirements" of surgical facilities through "efficient scheduling, prompt communication, and ensuring client satisfaction."

**3. Revenue Cycle Management**
> Skilled billing team focused on "effective communication" and addressing patient inquiries.

**4. Equipment and Supply Management**
> Clinical operations team maintains anesthesia equipment and manages "inventory and supply management system."

⚠️ **TO CONFIRM:** Full verbatim copy for all four service blocks.

### 3.4 Blog Preview Section — "Our Blog"
Three most recent posts displayed, followed by a "View All" link to `/blog/`.

At audit date, the three featured posts are:
1. Final Rules for the No Surprises Act IDR Process (June 8, 2026)
2. Anesthesia Induction With or Without Nitrous Oxide in Pediatric Patients (May 1, 2026)
3. Moderate Sedation vs. General Anesthesia for Outpatient Septoplasty (March 16, 2026)

### 3.5 Contact Section
**Form — 4 inquiry types (tabs or dropdowns):**
- General Inquiries
- Clients
- Anesthesia Providers
- Billing

⚠️ **TO CONFIRM:** Exact fields per form type (likely mirrors Virginia site structure).

**Physical Address:**
331 2nd Avenue South
Suite 400
Minneapolis, Minnesota 55401

**Phone:** +1-612-642-2580
**Email:** info@anesthesiaservicesmn.com

### 3.6 Footer
- Logo or business name
- Social icons: Facebook, Twitter, LinkedIn (3 channels — no Instagram unlike Virginia)
- Footer nav links
- Copyright line

⚠️ **TO CONFIRM:** Exact footer nav links and copyright text format.

---

## 4. Blog

### Overview
- **URL:** `/blog/`
- **Post URL pattern:** Root-level slug (e.g. `/no-surprises-act-idr-process/`) — NOT under `/blog/[slug]/`
- **Volume:** 36 posts, dating back to July 2023
- **Pagination:** Unknown — likely single page or 2 pages
- **Author:** Sally Li (confirmed on at least one post — "Final Rules for the No Surprises Act IDR Process")
- **Format:** Clinical, research-backed writing style

### All Known Blog Posts (Most Recent First)
| Title | Date | Slug |
|---|---|---|
| Final Rules for the No Surprises Act IDR Process | June 8, 2026 | /no-surprises-act-idr-process/ |
| Anesthesia Induction With or Without Nitrous Oxide in Pediatric Patients | May 1, 2026 | /nitrous-oxide-in-pediatric-anesthesia/ |
| Moderate Sedation vs. General Anesthesia for Outpatient Septoplasty | March 16, 2026 | /anesthesia-for-outpatient-septoplasty/ |
| Short- and Long-Acting Anesthetics in Peripheral Nerve Block | February 9, 2026 | /anesthetics-in-peripheral-nerve-block/ |
| Staying Hydrated Perioperatively | January 5, 2026 | /staying-hydrated-perioperatively/ |
| Robotic vs Laparoscopic Surgery: Impact on Outcomes | November 17, 2025 | /robotic-vs-laparoscopic-surgery-impact-on-outcomes/ |
| Airway Management: Conditions that Decrease Neck Mobility | October 6, 2025 | /airway-management-conditions-that-decrease-neck-mobility/ |
| Malnutrition in Older Adults: Perioperative Considerations | August 11, 2025 | /malnutrition-in-older-adults-perioperative-considerations/ |
| Sleep Quality After General Anesthesia | July 7, 2025 | /sleep-quality-after-general-anesthesia/ |
| HIPAA Rules for Healthcare Websites | June 2, 2025 | /hipaa-rules-for-healthcare-websites/ |
| Clinical Applications of Robotic Surgery | April 30, 2025 | /clinical-applications-of-robotic-surgery/ |
| Social Determinants of Surgery Outcomes | March 25, 2025 | /social-determinants-of-surgery-outcomes/ |
| Anesthesia Considerations for Patients with Anemia | February 3, 2025 | /anesthesia-considerations-for-patients-with-anemia/ |
| Preoperative Sedative Medications | December 23, 2024 | /preoperative-sedative-medications/ |
| Anesthesia for Eye Injections | November 21, 2024 | /anesthesia-for-eye-injections/ |
| Tumescent Anesthesia | October 14, 2024 | /tumescent-anesthesia/ |
| Clinical Priorities in the PACU | August 29, 2024 | /clinical-priorities-in-the-pacu/ |
| The Use of EXPAREL in Regional Anesthesia Nerve Blocks | August 8, 2024 | /the-use-of-exparel-in-regional-anesthesia-nerve-blocks/ |
| The Family Practice Anesthetist Model in Canada | July 25, 2024 | /the-family-practice-anesthetist-model-in-canada/ |
| Veno-Arterial Extracorporeal Membrane Oxygenation for Acute Myocardial Infarction Related Cardiogenic Shock | July 25, 2024 | /veno-arterial-extracorporeal-membrane-oxygenation-for-acute-myocardial-infarction-related-cardiogenic-shock/ |
| Breakthrough Pain After Orthopedic Surgery | June 24, 2024 | /breakthrough-pain-after-orthopedic-surgery/ |
| Lung Ultrasound for Diagnosis and Management of ARDS | July 8, 2024 | /lung-ultrasound-for-diagnosis-and-management-of-ards/ |
| Overview of End-Tidal Monitoring | May 24, 2024 | /overview-of-end-tidal-monitoring/ |
| Timing Between Major Surgeries | April 22, 2024 | /timing-between-major-surgeries/ |
| Demographic Trends in Life Expectancy | March 25, 2024 | /demographic-trends-in-life-expectancy/ |
| Steroids for Perioperative and Postoperative Shivering | February 25, 2024 | /steroids-for-perioperative-and-postoperative-shivering/ |
| Medicaid Reimbursements for Anesthesia | January 29, 2024 | /medicaid-reimbursements-for-anesthesia/ |
| Repurposing Anesthetic Drugs for Depression | January 2, 2024 | /repurposing-anesthetic-drugs-for-depression/ |
| How Sedation Affects the Brain | December 28, 2023 | /how-sedation-affects-the-brain/ |
| Ketamine Propofol in Combination | November 20, 2023 | /ketamine-propofol-in-combination/ |
| Pros and Cons of Regional Blocks | October 18, 2023 | /pros-and-cons-of-regional-blocks/ |
| Overview of Physician ACLS Training | September 8, 2023 | /overview-of-physician-acls-training/ |
| Role of Opioids in Anesthesia | July 5, 2023 | /role-of-opioids-in-anesthesia/ |
| Why Anesthesia Causes Nausea | May 11, 2023 | /why-anesthesia-causes-nausea/ |
| How to Prepare for Surgery and Anesthesia | April 6, 2023 | /how-to-prepare-for-surgery-and-anesthesia/ |
| Coughing After General Anesthesia | March 30, 2023 | /coughing-after-general-anesthesia/ |

### Blog Post Layout (Single Post — confirmed from sample)
- Full article body with headings and paragraphs
- Clinical, research-backed writing style
- **Author byline:** Sally Li (confirmed on "Final Rules for the No Surprises Act IDR Process")
- **Related posts** shown at bottom (e.g. "Medicaid Reimbursements for Anesthesia", "Pros and Cons of Regional Blocks")
- Tags: present (e.g. "No Surprises Act")
- No sidebar confirmed

---

## 5. Privacy Policy (`/privacy-policy/`)

Standalone page. Last updated February 21, 2023.

### Key Provisions:
- **Data collected:** Email, first/last name, phone, address; usage data (IP, browser info)
- **Tracking:** Cookies and web beacons for essential services, functionality, and performance
- **Data use:** Service provision, account management, contract fulfillment, customer contact, marketing
- **Third-party sharing:** Service providers, payment processors, affiliates, business partners
- **CCPA compliance:** California resident rights addressed (disclosure, opt-out, deletion)
- **Minors:** Does not knowingly collect data from under-13s
- **Contact for requests:** www.anesthesiaservicesmn.com or email

---

## 6. Design & Visual Style

### Overall Aesthetic
- Conservative, professional, trust-forward medical services design
- Standard WordPress/healthcare template look
- Prioritizes content and credibility
- **Assessment: Functional but dated** — same template family as sister sites

### Color Palette
⚠️ **TO CONFIRM:** Open live site in browser, use DevTools (F12 → Inspector) to extract exact hex values from nav, hero overlay, buttons, headings, and section backgrounds.
- Inferred: Blues/navys (medical trust palette), white backgrounds, dark text

### Typography
⚠️ **TO CONFIRM:** Use DevTools on live site to identify exact font-family names, weights, and sizes.

### Layout Patterns
- Single-column homepage with stacked sections
- Hero: full-bleed image + text overlay
- About: text-focused block
- Services ("How Can We Help"): 4 service blocks (fewer than Virginia's 5)
- Blog preview: 3 cards + "View All" link
- Contact: address/phone/email + 4-tab form switcher
- Footer: logo + 3 social icons + nav + copyright

### Images
- Hero: Full-width laparoscopic surgery OR photo (Getty Images, 2560×1708px)
- Content sections: professional medical photography (specifics unknown)
- No team/staff photos confirmed

---

## 7. Technical Details

| Detail | Value |
|---|---|
| CMS | WordPress |
| SEO Plugin | Rank Math (confirmed via sitemap generator tag) |
| Blog URL pattern | Root-level slug `/[post-slug]/` with trailing slash (different from Virginia's `/blog/[slug]/`) |
| Privacy Policy | Standalone page at `/privacy-policy/` |
| Payment portal | None (unlike Virginia which has `/epay/index.php`) |
| Schema markup | MedicalOrganization (schema.org) |

---

## 8. Content Gaps & Issues on Live Site

- **Generic social links:** Facebook, Twitter, LinkedIn profile URLs not confirmed — may point to generic homepages rather than business profiles
- **No Instagram** — Virginia and possibly Wisconsin have it; Minnesota does not
- **No payment portal** — Virginia has `/epay/index.php`; Minnesota has none
- **No team/staff bios** — professionals described generically, no individual profiles
- **No testimonials** visible
- **No FAQ** visible
- **Homepage hero uses mixed-case styling** ("mINNESOTA aNESTHESIA SERVICES") — unclear if intentional design choice or artifact
- **About section body copy not fully confirmed** — needs verbatim extract from live site

---

## 9. Differences vs. Sister Sites

| Feature | Minnesota | Virginia | Wisconsin |
|---|---|---|---|
| Blog post URL pattern | `/[slug]/` (root) | `/blog/[slug]/` | Unknown |
| Blog volume | 36 posts (Mar 2023–Jun 2026) | 72+ posts (Sep 2020–present) | 30+ posts |
| Services count | 4 | 5 | Similar |
| Three-pillar row | Not confirmed | Present (Consistent Coverage / Quality Improvement / Leveraging Technology) | Unknown |
| Social channels | 3 (FB, Twitter, LinkedIn) | 4 (FB, Twitter, Instagram, LinkedIn) | 3 (no Instagram) |
| Payment portal | None | `/epay/index.php` | None |
| Blog author shown | Yes (Sally Li) | Not confirmed | Unknown |

---

## 10. Components to Build

- [ ] Navigation bar (sticky, anchor-aware)
- [ ] Hero section (headline + tagline, full-bleed OR image background)
- [ ] About Us section
- [ ] Services section ("How Can We Help") — 4 service blocks
- [ ] Blog preview section — 3 featured posts + "View All" link
- [ ] Contact section — 4-tab form switcher + address/phone/email
- [ ] Footer (logo + 3 social icons + nav + copyright)
- [ ] Blog index page (`/blog/`)
- [ ] Blog post template (with author byline, tags, related posts)
- [ ] Privacy Policy page (`/privacy-policy/`)

---

## 11. Rebuild Notes (To Fill In As Work Progresses)

### Design Decisions Made During Rebuild
*(Fill in here as decisions are made)*

### Content Changes From Original
*(Note any copy edits, additions, or removals here)*

### Confirmed Improvements Requested
- [ ] *(To be filled in)*
