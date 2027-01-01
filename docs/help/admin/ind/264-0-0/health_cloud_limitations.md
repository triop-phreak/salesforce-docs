---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d82a2fc431a11615f76a3a99817803fef3d73f1b9bcaf491c906f3162a8f6fa0
title: Health Cloud Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/health_cloud_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.health_cloud_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11915926651e3c8edc748ab3786e99ed3b0dfbc67ade20c6b252d7449c811f6d
description: Health Cloud has some specific behaviors and limitations that may be different from your users’ standard Salesforce experience.
products:
  - Health
release: "264"
---
# Health Cloud Limitations

Health Cloud has some specific behaviors and limitations that may be different from your users’ standard Salesforce experience.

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

## Security

Event monitoring doesn’t log which patients appear on the Today page, the Patient List pages, or the Candidate Patients page. Event monitoring does log that a user went to those pages, but doesn’t log the details on what is displayed on those pages. However, when you select a patient to view in the Health Cloud console, it logs the ID of that patient.

## Behavior and Access

When you add a task to the care plan, it doesn’t appear on the Timeline until you refresh the Timeline. Refresh the Timeline by selecting the Timeline from the Patient Card tab switcher.

When you add a task to the care plan, it doesn’t appear on the Today page until you refresh the Today page. You can refresh the Today page by refreshing your browser.

You can’t sort a column in a list that is based on an encrypted field.

List view pages display up to 500 patients per page. Sorting and searching applies to the data within a single page in the patient list.

Long text fields (such as description fields) and the Address field aren’t supported as filter criteria when creating a patient list. To filter on an address, use subfields such as the Street field.

## Localization

Health Cloud supports the following languages: Chinese (Traditional), Dutch, English (United Kingdom), Finnish, French, German, Japanese, Korean, Portuguese (Brazil), Spanish, and Spanish (Mexico) (es\_MX).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important

**Legal Disclaimer for Language Support and Regulatory Requirements**

Although Health Cloud supports a language, it doesn’t indicate that Salesforce has done a legal compliance evaluation for all countries in which that language is spoken. You are responsible for determining whether there are any legal or regulatory requirements that apply to using Health Cloud for every country in which you intend to use it.

The column names in the Patient List aren’t localized and remain in the language used to create them. For example, if the labels for column names were created in an English org, they only display in English.

Users can edit the Patient List only when they have the same language and locale as the org in which the list was created. When someone edits a list created in a language different from their own, they receive an error.

The delivered All Patients list appears in English only.

The Category and Sub-Category fields in the Patient Card Menu can’t be localized using the Translation Workbench. To display the labels in another language, deactivate or delete the delivered field configuration record. Then, create a different field record in the language for that org.

The Friendly Name field used as a display label in the Timeline and Patient Card can’t be localized using the Translation Workbench. To display the labels in another language, create a different field record in the language for that org and set the language field to the new label’s language.

## Uninstallation Failure Due to Flow Dependency

When attempting to uninstall the Health Cloud managed package, the uninstallation may fail due to unresolved dependency errors pointing to flows, even if those flows do not explicitly reference the package. This occurs because certain Health Cloud objects (such as Candidate Patient or Activity-enabled EHR objects) are automatically added as polymorphic lookup options under the Related To ID (WhatId) field on activities like Email Messages, Tasks, and Events; the underlying flow metadata continues to evaluate these implicit mappings during the uninstall process. To resolve this, you must review your flow mappings to explicitly remove any Related To ID (WhatId) references tied to these Health Cloud objects, deactivate the impacted flows, and then retry the package uninstallation.