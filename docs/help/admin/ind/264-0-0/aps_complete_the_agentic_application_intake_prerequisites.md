---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09940f6cc1f49c6921ef539ac992a426fb4711d9d9e5cdd0ba69e0d568944f58
title: Complete the Agentic Application Intake Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_complete_the_agentic_application_intake_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_complete_the_agentic_application_intake_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 785bc9e1543e36f1a1f20bc86e51ea673bb162d4f1c744b15aba5ac36d5b0a25
description: Before you set up Agentic Application Intake, turn on the features it uses.
products:
  - Public Sector
release: "264"
---
# Complete the Agentic Application Intake Prerequisites

Before you set up Agentic Application Intake, turn on the features it uses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65718e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65718e60 ">To complete these prerequisites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65718e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Turn on Digital Experiences. From Setup, in the Quick Find box, enter Digital Experiences, select **Settings**, and turn on Digital Experiences.
2. Turn on Einstein. From Setup, in the Quick Find box, enter Einstein Setup, select **Einstein Setup**, and turn on **Turn on Einstein**.
3. Turn on Discovery Framework. From Setup, in the Quick Find box, enter General Settings, select **General Settings**, and select **Discovery Framework**.
4. Deploy the application forms template. From Setup, in the Quick Find box, enter Discovery Framework Sample Templates, select **Discovery Framework Sample Templates**, select **Public Sector Licensing, Permits, and Inspections Application Forms**, and click **Deploy**.
5. Let applicants pause flows. From Setup, in the Quick Find box, enter Process Automation Settings, select **Process Automation Settings**, select **Let users pause flows**, and save.
6. Turn on Document AI for Public Sector. From Setup, in the Quick Find box, enter Document AI Settings, select **Document AI Settings**, and turn it on.
7. Turn on state and country picklists. From Setup, in the Quick Find box, enter State and Country/Territory Picklists, select **State and Country/Territory Picklists**, and enable picklists for standard address fields.
8. Turn on Person Accounts.
9. Turn on Contacts to Multiple Accounts.
10. Create the expression set and the decision tables that the intake flow uses.
    
    See [Decision Tables in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_decision_tables.htm&release=264.0.0&type=5 "Provide faster and more accurate public services with rules-driven automation.") and [Automatically Calculate Application Fees](https://help.salesforce.com/s/articleView?id=ind.psc_admin_automatically_calculate_application_fees.htm&release=264.0.0&type=5 "Use Business Rules Engine to automatically calculate processing fees associated with business license applications.").