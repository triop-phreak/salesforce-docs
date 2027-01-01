---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf937f7aa3314445558bed5f77de6fb2e35398810624ea57054fb997a71051b0
title: Transfer Credit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_transfer_credit.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_transfer_credit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6bb865ca325a74c57535dcf6fd264af49c4238c20e0425f5f8fc5f3f69b141e
description: Create and manage transfer equivalency relationships and the entire transfer credit process from a single place in Education Cloud that automatically matches and suggests credits. Registrars can use the guided process to review submitted documentation and to articulate transfer credit requests. Applicants request estimates for transferable credits directly in the application portal on the Experience Cloud site.
products:
  - Education
release: "264"
---
# Transfer Credit

Create and manage transfer equivalency relationships and the entire transfer credit process from a single place in Education Cloud that automatically matches and suggests credits. Registrars can use the guided process to review submitted documentation and to articulate transfer credit requests. Applicants request estimates for transferable credits directly in the application portal on the Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

Provide eligible applicants with the means to accelerate their learning journey, helping them save time, effort, and fees by granting transfer credits. The registrar staff can consider an applicant's transfer credit application if the applicant has:

- Prior learning experience from another educational institution in the same or similar offering
- Relevant work experience that qualifies them to be of higher academic standing
- Certifications from recognized institutions or assessment standards, such as prior learning assessments or the College-Level Examination Program
- Military experience

Registrars configure a Transfer Credit stage in admissions applications to receive transfer credit evaluation requests. Applicants can request transfer credit estimates for prior learning directly on the [Experience Cloud application portal](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_transfer_credit_requests_from_site.htm&release=264.0.0&type=5 "Current students can request official transfer credit for prior learning directly from an Experience Cloud site. Students open the transfer credit application from a Unified Catalog service, add their prior learning, and submit a request."). To request estimates, applicants enter prior learning details and upload supporting documents. If they received unofficial transfer credit estimates from the [Transfer Credit Agent](https://help.salesforce.com/s/articleView?id=sfdo.ec_transfer_credit_agent.htm&language=en_US), applicants can reuse these to prefill their applications. When an applicant submits their information, the application automatically creates official transfer credit requests.

When the applicant enrolls, the approved transfer credits apply toward their program requirements.

## Example: Prospective applicant who wants to transfer to your institution

John, a transfer applicant, is seeking to transition from a sending institution (community college) to your university's Computer Science program. During the admissions cycle, John submits his official academic transcripts for a formal transfer credit evaluation.

The Office of the Registrar reviews his coursework to determine articulation. They analyze his Math 181: Calculus 1 (4 Credits) against the university's MATH 31A: Differential and Integral Calculus (4 semester units). By reviewing the course syllabus and learning outcomes, the registrar establishes a direct equivalency.

- **[Set Up Your Org for Transfer Credits](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_org_for_transfer_credits.htm&release=264.0.0&type=5)**  
    Configure Education Cloud so learners can submit transfer credit requests and transcripts, and staff can review and process them.
- **[Set Up Transfer Credit for Applicants](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_transfer_credits_for_applicants.htm&release=264.0.0&type=5)**  
    Configure the TransferCreditWrapper Omniscript, add a Transfer Credit dynamic application stage, and set up Experience Cloud access so that applicants can submit transfer credit information.
- **[Set Up Transfer Credit Requests from an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_transfer_credit_requests_from_site.htm&release=264.0.0&type=5)**  
    Current students can request official transfer credit for prior learning directly from an Experience Cloud site. Students open the transfer credit application from a Unified Catalog service, add their prior learning, and submit a request.
- **[Set Up Learning Equivalency Rules](https://help.salesforce.com/s/articleView?id=sfdo.ec_prepare_data_for_transfer_credits.htm&release=264.0.0&type=5)**  
    Set up learning records and equivalencies to evaluate applicants’ prior learning for transfer credit. Map source achievements to the achievements your institution grants, then publish and activate the equivalency. These rules serve as the source of truth for your articulation and admissions staff.
- **[Set Up Learning Equivalency for Registrar](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_learning_equivalency_registrar.htm&release=264.0.0&type=5)**  
    To map an equivalency between the external and internal learnings, configure the Learning Equivalency record page.
- **[Manage Transfer Credit Requests](https://help.salesforce.com/s/articleView?id=sfdo.ec_manage_transfer_credit_requests.htm&release=264.0.0&type=5)**  
    Evaluate transfer credit requests to determine which prior academic credits meet your institution’s requirements. The registrar reviews submitted materials to establish which previously earned credits meet necessary standards. The final list of accepted transfer credits determines the applicant's time to complete a degree.