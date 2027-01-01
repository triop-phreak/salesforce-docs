---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 050f33e33fdc764c011bcf26f3f85ce2a0d9b0852da8fad7fa46d06564b9a3ba
title: Allowlist External Domains To Show Disclosures in an Inline Frame
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_allow_external_domains_show_disclosures_in_inline_frame.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_allow_external_domains_show_disclosures_in_inline_frame.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e102cc5e9dd8fb55b1bbd727116a9952780edfcb3fd627be8b16ccec8441505
description: To enable the Salesforce Disclosure and Compliance Hub Connector for Word app to show your disclosures in an inline frame (iframe), allowlist your org domains in the session settings.
products:
  - Net Zero
release: "264"
---
# Allowlist External Domains To Show Disclosures in an Inline Frame

To enable the Salesforce Disclosure and Compliance Hub Connector for Word app to show your disclosures in an inline frame (iframe), allowlist your org domains in the session settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d12444e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12444e72 ">To modify session security settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12444e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Session Settings, and then select **Session Settings**.
2. In the Trusted Domains for Visualforce and Survey Inline Frames section, click **Add Domain**.
3. On the Session Settings Setup page, in the Trusted Domains for Inline Frames section, click **Add Domain**.
4. Enter the domain.
    
    Acceptable formats are example.com, https://example.com, and \*.example.com.
5. To enable the specified domain to load surveys in an iframe, for the appropriate IFrame Type for this domain, select **Disclosure and Compliance Hub Connector**.
6. Save your changes.
7. To edit a domain in your Trusted Domains for Inline Frames list, click **Edit** for the domain.
8. To delete a domain in your Trusted Domains for Inline Frames list, click **Del** for the domain.

#### See Also

- [Specify Trusted Domains for Inline Frames](https://help.salesforce.com/s/articleView?id=products.security_clickjack_specify_iframe_trusted_domains.htm&type=5&language=en_US)