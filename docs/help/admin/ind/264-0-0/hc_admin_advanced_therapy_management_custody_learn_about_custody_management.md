---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95196027f11839cb01d40277a4f8479a8d619a9dff060dae44e2860dbdb8fa1e
title: Get to Know Custody Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_advanced_therapy_management_custody_learn_about_custody_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_custody_learn_about_custody_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c75cc060a68a9f0d1338e11ea254128b3fdfd82f4bfbd43295a751ee4526c46
description: Advanced Therapy Management’s Chain of Custody (CoC) and Chain of Identity (CoI) capabilities help you comply with pharmaceutical regulations and uphold safety standards across the lifecycle of an advanced therapy. CoC helps you maintain a digital trail of the patient’s collected biosample as it passes through the various stages, steps, and tasks of an advanced therapy. CoI ensures that the right patient receives the right treatment by assigning a unique identifier to the collected biosample.
products:
  - Life Sciences
release: "264"
---
# Get to Know Custody Management

Advanced Therapy Management’s Chain of Custody (CoC) and Chain of Identity (CoI) capabilities help you comply with pharmaceutical regulations and uphold safety standards across the lifecycle of an advanced therapy. CoC helps you maintain a digital trail of the patient’s collected biosample as it passes through the various stages, steps, and tasks of an advanced therapy. CoI ensures that the right patient receives the right treatment by assigning a unique identifier to the collected biosample.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
              or Life Sciences Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

You can create custody records automatically as part of Advanced Therapy Management’s Therapy Orchestration. When you create an enrollee record, Therapy Orchestration is set in motion. When a care program enrollee work order (such as Apheresis) is in progress, the Override Custody Verification Type When Work Order Is Changed flow creates the related custody records. When a care program enrollee work order step (Identity Verification) is in progress, the Override Custody Verification Type When Work Order Step Is Changed flow creates the related custody records.

You can create electronic signature records for chain of custody entries automatically by creating a flow or overriding a managed flow. You can also use a subflow to confirm if all signatures on a trail are complete.

The Evaluate Step and Task Completion Status flow checks whether custody of a biosample for each step and task has been fulfilled. The Process Advanced Therapy Work Orders orchestration flow moves on to the following step, if any, only after custody is complete.

As part of CoI, you assign a unique identifier that represents the biosample (custody item). The identifier can originate in Salesforce or from external systems. Maintaining the CoI ensures the integrity of the custody item.

- **[Configure Custody Records With Workflows](https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_configure_custody_records_with_workflows.htm&release=264.0.0&type=5)**  
    To successfully execute the therapy orchestration workflows and capture custody data, set up a Custody Verification Type Override decision table and create a Custody Verification Type Override record.
- **[Configure Chain of Identity for a Custody Item](https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_configure_chain_of_identity.htm&release=264.0.0&type=5)**  
    When the Create Custody Chain Entries flow is executed, it creates custody items and custody chain entries. Add a unique identifier to the custody item to maintain a chain of identity throughout all the therapy orchestration processes.
- **[Track Chain of Custody Data](https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_track_chain_of_custody_data.htm&release=264.0.0&type=5)**  
    Capture all custody-related changes in a therapy orchestration workflow, including the date and time of past events, and new data that’s generated after every change. Ensure regulation compliance by tracking and auditing the history of chain of custody events.