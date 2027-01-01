---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 743d82ecf9a195fa26dbf7ee76a3d036f75916796ac0be72fd347dce769487f0
title: Set Up Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_admin_promotion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_admin_promotion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f42e9ee9c0ae34889ae762b383135828a8889a923f1cc600e9738074c6651682
description: A promotion is a marketing and communication activity that boosts a product’s sales volume and revenue, and thereby helps enhance the brand’s long-term value.
products:
  - Consumer Goods
release: "264"
---
# Set Up Promotions

A promotion is a marketing and communication activity that boosts a product’s sales volume and revenue, and thereby helps enhance the brand’s long-term value.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

A promotion is anchored on a customer or customer set, whereas an event doesn't have an anchor. Typically, events that define important public events or holidays are either country-specific or region-specific and act as reference points for other promotions.

With Trade Promotion Management, your marketing and sales teams and key account managers (KAMs) can plan, execute, and monitor your promotion plans. The application allows you to create and maintain promotion templates that act as blueprints for creating different promotions categories.

- **[Program Planning](https://help.salesforce.com/s/articleView?id=ind.tmp_concept_program_planning.htm&release=264.0.0&type=5)**  
    Trade strategies and brand-specific priorities include guidance on distribution, shelf merchandising, and pricing that supports the account-level planning process.
- **[Promotion Templates](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_promotion_templates.htm&release=264.0.0&type=5)**  
    A promotion template defines the type of promotion a key account manager can create. A business admin builds the template before KAMs create promotions from it.
- **[Understand Tactics](https://help.salesforce.com/s/articleView?id=ind.what_is_a_tactic.htm&release=264.0.0&type=5)**  
    A tactic describes an action or procedure as a step while executing a promotion. Tactics are executable parts of promotions and the lowest items that you can implement within a campaign.
- **[Condition Templates](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_admin_condition_template.htm&release=264.0.0&type=5)**  
    Use condition templates to define customer conditions, product conditions, or customer-specific product conditions. The conditions can be saved for various combinations of products, customers, measure codes, and time frames.
- **[Calculate Parent and Child Promotions](https://help.salesforce.com/s/articleView?id=ind.tpm_ref_calculate_parent_and_child_promotions.htm&release=264.0.0&type=5)**  
    The system calculates the KPIs of child promotions based on the KPI configuration of the child promotion KPI set. After all the child promotions are calculated, the system calculates the parent promotion by aggregating the KPI values of child promotions.
- **[Promotion Screen Configuration](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_concept_configure_promotion_calculation.htm&release=264.0.0&type=5)**  
    To view only the fields you work with, you can configure the Advanced Promotion page.
- **[Enable Promotion Data Download](https://help.salesforce.com/s/articleView?id=ind.tpm_task_enable_download_promotions.htm&release=264.0.0&type=5)**  
    Key account managers can download promotion data as CSV files when you add the Download button in the Promotion P&L grid.
- **[Add Interactive Dashboards to Your Promotions](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_promo_dashboard.htm&release=264.0.0&type=5)**  
    Add an interactive dashboard to a promotion’s edit page to see interactive visualizations of your promotion's displayed data and related records.
- **[Calculate Promotions](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_calculate_promotions.htm&release=264.0.0&type=5)**  
    The system calculates promotions by using a nightly batch process (batch calculation).
- **[Long-Term Agreements](https://help.salesforce.com/s/articleView?id=ind.tpm_account_plan_long_term_agreement.htm&release=264.0.0&type=5)**  
    A Long Term Agreement (LTA) is a contract between a manufacturer and a retailer over an extended period.
- **[Promotion Sharing](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_promotion_sharing.htm&release=264.0.0&type=5)**  
    Promotion sharing is an add-on feature, provided outside the managed package, that uses Apex to control which promotion records and product categories users can access.
- **[TPM Promotion Integration with RE](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_tpm_promotion_integration_with_re.htm&release=264.0.0&type=5)**  
    TPM promotions marked as transfer-relevant automatically recreate as sellable RE promotions, either through UI triggers or a batch process, with logic you can customize via hooks.
- **[Promotion API](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_concept_biz_object_api_workflows.htm&release=264.0.0&type=5)**  
    The Promotion API lets external systems create and mass-load promotions by transforming a simple JSON structure into the platform's Business Object JSON format through configurable workflow steps.
- **[Understanding How KPIs are Calculated when Tactic Costs are Updated Manually](https://help.salesforce.com/s/articleView?id=ind.concept_manual_tactic_cost.htm&release=264.0.0&type=5)**  
    For lump sum tactic costs, selecting Fixed Totals on a KPI keeps its total value fixed to your manual input, at every planning hierarchy level, instead of letting the nightly batch update it.
- **[Push a National Promotion](https://help.salesforce.com/s/articleView?id=ind.tpm_task_push_national_promotion.htm&release=264.0.0&type=5)**  
    Push a promotion anchored to a customer or customer set at a higher hierarchy level down to eligible customers at lower planning levels, creating or syncing a child promotion for each.
- **[Create a Promotion](https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_a_promotion.htm&release=264.0.0&type=5)**  
    Create a promotion from an active promotion template, or from the Trade Calendar, and add tactics to populate its promoted products and pricing details.
- **[Copy a Promotion](https://help.salesforce.com/s/articleView?id=ind.tpm_task_copy_promotion.htm&release=264.0.0&type=5)**  
    Copy an existing promotion to quickly create a new one, carrying over the components defined in the promotion hierarchy, such as manually adjusted period data.
- **[Derive Promotions](https://help.salesforce.com/s/articleView?id=ind.tpm_derive_promotions.htm&release=264.0.0&type=5)**  
    Derive a promotion to reuse a promotion to speed up the process of creating promotions. Deriving a promotion in Salesforce involves a structured process where the system automatically determines crucial dates and copies specific components from the source promotion.
- **[Download Promotion Data](https://help.salesforce.com/s/articleView?id=ind.tpm_task_download_promotions.htm&release=264.0.0&type=5)**  
    You can download promotion data if your admin enables the Download button for promotions.
- **[Delete a Promotion](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_delete_promotion.htm&release=264.0.0&type=5)**  
    Delete a promotion for an account permanently with all references to products and tactics.
- **[Close a Promotion](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_close_tactic_promotion.htm&release=264.0.0&type=5)**  
    Manually close promotions when no further changes, claims, or actuals are expected.
- **[Freeze or Unfreeze Promotions](https://help.salesforce.com/s/articleView?id=ind.tpm_task_freeze_and_unfreeze_promotions.htm&release=264.0.0&type=5)**  
    Freeze a promotion to lock in its dynamically resolved product list before a cutoff date, or unfreeze it to resume automatic updates as master data changes.
- **[Mass Copy Promotions](https://help.salesforce.com/s/articleView?id=ind.tpm_task_mass_copy_promotions.htm&release=264.0.0&type=5)**  
    Mass copy promotions to reduce the effort and time involved, minimize errors, and increase the efficiency and accuracy of the planning process.
- **[Tactic Funds](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_tactic_funds.htm&release=264.0.0&type=5)**  
    Tactic funds are funds that allocate money to a tactic. Tactic funds prepare key values that enable proper calculation, storage, and visibility of fund-specific metrics.
- **[Prevent a Promotion from Being Deleted](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_lock_deletion.htm&release=264.0.0&type=5)**  
    Configure the promotion lock status setting to specify which promotion phases block deletion. By default, Committed and For Approval promotions are locked.
- **[Translate Promotion Breadcrumbs for Building Blocks](https://help.salesforce.com/s/articleView?id=ind.tpm_task_translating_promotion_breadcrumbs_for_building_blocks.htm&release=264.0.0&type=5)**  
    Translate promotion breadcrumbs for building blocks to show building blocks that don’t have the word Promotion in the label. You can translate the labels in the breadcrumbs in Promotion Detail and Promotion P&L.