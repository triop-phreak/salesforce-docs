---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc86d8e545271867e8165440e93e4b2060ca2923e92221cd24451dc0ea119740
title: Set Up Underwriting Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_set_up_underwriting_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_underwriting_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe84f8c1a5ed508b7724669971875366db0916ace951e97866beb123222b241f
description: Before creating underwriting rules, set up stage management, configure rule library, and add the Underwriting Rules component to the Product details page.
products:
  - Insurance
release: "264"
---
# Set Up Underwriting Rules

Before creating underwriting rules, set up stage management, configure rule library, and add the Underwriting Rules component to the Product details page.

## Set Up Stage Management

Define how quotes progress through different stages in your business process. Create a stage definition for the Quote object and configure stage transitions for each stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance Platform</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d418644e66">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d418644e66 ">To configure Stage Management:</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d418644e66 ">Stage Management Design User</td>
              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d418644e66 ">To enable stage management for users:</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d418644e66 ">Stage Management User</td>
              </tr>
            </tbody>
          </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note Before setting up Stage Management, create at least one record type for the Quote object. If you create stage definitions without record types and add record types later, the stage transitions and any rules based on those transitions become invalid.

1. Enable the Stage Management setting.
    1. From Setup, in the Quick Find box, find and select **Stage Management**.
    2. Turn on **Stage Management**.
2. Create a stage definition.
    1. From the Stage Management page, click **New**.
    2. Enter a name for the stage definition.
    3. In the Reference Object, select **Quote**.
    4. In the Reference Object Field, select **Status**.
    5. If needed, select a record type for the Quote object.
    6. Save the stage definition.
3. Configure stage transitions to define stage movement for the Quote object. For example, define the stage transition to move the quote from the Submitted stage to the Approved stage and from the Submitted stage to the Rejected stage.
    1. Click the name of the stage definition to open the definition in the Stage Management console.
    2. In the Stage Management console, to add a stage transition for the source stage, click **Add Stage Transition**.
    3. In Transition To, select the target stage.
    4. Click **Add**.
        
        Add stage transitions for all stages to create a stage transition plan for your business process.
4. Activate the stage definition.

## Configure Rule Library

Configure a rule library that stores and runs underwriting rules that use Business Rules Engine. For rules that use Constraint Rules Engine, rule logic is defined in constraint models instead.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance Platform</td></tr></tbody></table>

If your underwriting rules use Constraint Rules Engine, you don't need a rule library. Instead, define rule logic in constraint models. For setup instructions, see [Constraint Rules Engine Adoption for Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_advanced_configurator.htm&release=264.0.0&type=5 "Adopt Constraint Rules Engine (CRE) for insurance quoting to validate complex product configurations with constraint-based logic. This feature is in beta and supports deeply nested bundles, cross-product dependencies, and multi-instance insurance scenarios. CRE ensures accurate quoting by preventing invalid selections while you transition from Business Rules Engine to a constraint-driven model.").

1. From the App Launcher, find and select **Rule Libraries**.
2. Click **New**.
3. Enter a name and API name for the rule library.
4. Select the usage type as **Underwriting**.
5. Enter the context definition name. This value is the developer name of the context definition that's extended from InsuranceContext, for example, InsuranceContext.
6. Save your changes.

## Add the Underwriting Rules Component to the Product Details Page

Use Lightning App Builder to add the Underwriting Rules Lightning web component to the root product details page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance Platform</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d418644e319">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d418644e319 ">To add the Underwriting Rules component</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d418644e319 ">Digital Insurance Product Administration</td>
              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **Product Catalog Management**.
2. Select a root product.
3. On the root product details page, from Setup, select **Edit Page**.
4. Add a new custom tab and give your tab a unique, descriptive label. For example, Underwriting Rules.
5. In Lightning App Builder, drag the Underwriting Rules component to the new tab in the page layout.
6. To choose how you want to activate the page, click **Activation**.
7. Select the APP, RECORD TYPE, AND PROFILE tab to assign the page to a combination of Lightning apps, record types, and profiles.
8. To show the Underwriting Rules component only for root products, set the record type scope to **Product** when adding assignments.
9. Save your changes.

## Create Rule Evaluation Actions

Define actions for rule evaluation outcomes by using auto launched flows to automate tasks like sending emails when a rule evaluates to true or false.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance Platform</td></tr></tbody></table>

Create actions for scenarios when a rule evaluates to true and when it evaluates to false. Underwriting rules support only auto launched flows for rule evaluation actions. For example, you can configure an auto launched flow with the Send Email core action to send a success email when the rule evaluates to true and a failure email when it evaluates to false.

In this example, admin sets up a flow to trigger a success email when the rule evaluates to true

1. From Setup, in the Quick Find box, search for and select **Flows**.
2. Click **New Flow** and select **Start from Scratch**.
3. Click **Next**.
4. Select **Auto Launched Flow (No Trigger)** and click **Create**.
5. In Flow Builder, add a new **Send Email** action element.
6. Provide the label and API name for your flow and specify email content and recipients.
7. Save your changes.
8. Activate the flow.

#### See Also

- [Send Email Flow Core Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_sendemail.htm&language=en_US)
- [Options for Sending Emails from Flows](https://help.salesforce.com/s/articleView?id=platform.flow_build_actions_email.htm&language=en_US)