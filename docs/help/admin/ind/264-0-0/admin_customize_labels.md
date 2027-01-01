---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83e3cfca722572c836c6118147194e6541ba5fe82d3433f538d09b77619c4ed4
title: Customize Health Cloud Labels (Managed Package Feature)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_customize_labels.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_customize_labels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abcc839978a8cb27999c8a3fe06a798e2618bf37089d6000341d5bdde349870b
description: If you want to change the delivered labels to suit your org, here’s a quick and easy way to do that.
products:
  - Health
release: "264"
---
# Customize Health Cloud Labels (Managed Package Feature)

If you want to change the delivered labels to suit your org, here’s a quick and easy way to do that.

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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note To override custom labels, you must enable the Translation Workbench and add English as a supported language.

Health Cloud has a broad range of use cases, and it’s important that its terminology reflects each use case, such as a payer use case. Health Cloud is delivered with a default label of patient; however, it’s adaptable and you can modify the terminology to best suit your org. The custom labels delivered with the Health Cloud package can’t be edited, but you can override them by creating a translated version of the label.

1. From Setup, in the Quick Find box, enter Custom Labels, and then select **Custom Labels**.
2. In the list of custom labels, select the name of the custom label you want to modify and click **Edit**. Here are a few examples of commonly customized labels.
    
    - Header\_Patient\_Navigation
    - Header\_Patient\_Info
    - Patient\_Card\_Header
3. Click the **New Local Translation/Overrides** button.
4. Select English as the language and enter the new label.
    
    Change patient to member (or whichever label is most useful for your org).
5. Save your changes.

Complete these steps for each label and you’re all set!