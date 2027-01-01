---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79d723d3367076c83d494e8710576324264a821f01d30a9b734cefe7959af6f7
title: Considerations for Agency Billing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_considerations_for_agency_billing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_considerations_for_agency_billing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7414a572dba78a7fee137aef3c57177c323b2a22add152dcd2b53fccdd28e274
description: Here are some important considerations when using Agency Billing with insurance policies.
products:
  - Insurance
release: "264"
---
# Considerations for Agency Billing

Here are some important considerations when using Agency Billing with insurance policies.

- Agency Billing supports billing only at terminal nodes, such as coverages. Billing isn’t supported at aggregated parent levels like policy or asset when child components exist.
- Agency Billing supports policy hierarchies of up to five levels, with surcharges allowed as an additional level. Because billing involves intensive calculations, deeper or more complex hierarchies aren’t supported and may impact billing performance.
- Taxes and fees must be modeled using Surcharge records to be included in billing. Amounts entered directly in tax or fee fields on policy components aren’t considered for billing.
- Agency Billing doesn’t support billing for taxes or fees associated at parent levels in the policy hierarchy. Associate surcharges only at terminal nodes, such as coverages.
- Agency Billing doesn’t support aggregated billing. If a policy has child components, billing always occurs at the most granular terminal level. Because billing involves intensive calculations, designs with very deep or highly complex hierarchies may impact performance and aren’t supported beyond the defined limits.
- The Send to Billing action is available only for policies whose billing type matches the values configured in Agency Billing setup. Policies with a non-matching billing type aren’t eligible for billing.
- Set the correct billing type before issuing the policy. Changing the billing type after issuance may affect the policy’s eligibility for the Send to Billing action.
- If your org is upgraded and no billing type eligibility is configured, all billing types are allowed by default. This preserves existing Send to Billing behavior for orgs that haven’t set up billing type restrictions.
- If you add custom values to the Insurance Policy Billing Type picklist, also add those values to the billing type eligibility configuration in Agency Billing setup. Otherwise, policies using those values aren’t eligible for billing.