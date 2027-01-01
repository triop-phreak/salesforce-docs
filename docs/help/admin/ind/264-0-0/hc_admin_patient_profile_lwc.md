---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: daa1f0c2aca180a261f1ec755ae1947cf599378ebbeb258c6450f0b8c2665bfd
title: One-Card Patient Summary with Patient Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_patient_profile_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_patient_profile_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2596b9019d55897f6000a65db3186329e78d2772071b8ad700d9154d565f42b
description: Patient Profile summarizes one patient for a Provider or Payer persona. To show the card on patient accounts, add the Patient Card component to your Account Lightning record page.
products:
  - Health
release: "264"
---
# One-Card Patient Summary with Patient Profile

Patient Profile summarizes one patient for a Provider or Payer persona. To show the card on patient accounts, add the **Patient Card** component to your Account Lightning record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

Patient Profile summarizes one patient. When you place the component, select the Provider persona for a clinical view or the Payer persona for a coverage view.

When you create the component with the Patient Card skill, **Patient Card** becomes available under **Custom** in Lightning App Builder. Drag **Patient Card** from Custom onto the Account Lightning record page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note This Patient Card component is separate from the Patient Card in the Health Cloud console. Adding it to the Account record page has no impact on the console Patient Card.

1. From Setup, click the Object Manager tab, and then click **Account**.
2. Click **Lightning Record Pages**.
3. Open the Account record page and click **Edit**.
4. Under **Custom**, drag **Patient Card** onto the page.
    
    Patient Card is listed under Custom after you create it with the Patient Card skill.
5. In the properties, for **Persona**, select **Provider** or **Payer**.
6. Save the record page, and then activate the page if you have not previously activated it.

To create or customize Patient Profile, use the Patient Card skill (`industries-patient-card-generate`).

Keep the component specification as a Markdown file. In Claude Code, send one prompt. The prompt points at that file, names the skill, and includes the org login URL.

```
/path/to/final.md use the industries-patient-card-generate skill and create a patient card in this org <org URL>
```

Claude Code reads the Markdown file, builds the Lightning web component, and deploys it to the org. After the deploy finishes, **Patient Card** is available under **Custom** in Lightning App Builder. Drag the component onto the person account record page.