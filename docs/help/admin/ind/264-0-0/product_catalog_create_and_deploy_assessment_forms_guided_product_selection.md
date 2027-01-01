---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5db2219173ddbe74577774c0159caf986d03a28640a7412a18bf690611728e36
title: Create and Deploy Requirement Assessment Forms for Guided Product Selection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_create_and_deploy_assessment_forms_guided_product_selection.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_and_deploy_assessment_forms_guided_product_selection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ada31d2d53f2fce72e2559908d7d082e501a002493e92b65377f6e94f8a9983
description: For each requirement that you want to provide guidance for, create a set of questions, add the questions to a form, add logic to the form, and deploy the form. When your users (such as sales reps and customers) answer these questions, Guided Product Selection uses the answers to show the most suitable products.
products:
  - Revenue Cloud
release: "264"
---
# Create and Deploy Requirement Assessment Forms for Guided Product Selection

For each requirement that you want to provide guidance for, create a set of questions, add the questions to a form, add logic to the form, and deploy the form. When your users (such as sales reps and customers) answer these questions, Guided Product Selection uses the answers to show the most suitable products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d242943e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d242943e62 ">To create and deploy assessment forms:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242943e62 ">
              <ul>
                <li>Product Catalog Management Designer permission set</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Create Assessment Questions

1. From the Product Catalog Management app’s home page, click **Assessment Questions**.
2. Create questions with Select as the data type. See [Create Questions](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_questions.htm&type=5&language=en_US).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)
    
    Important It’s recommended that you add up to 4 response values.

## Create a Form

1. Create a form by using one of these methods.
    
    - From the Assessment Questions page, select the assessment questions, and then click **Select Questions**. Then define the assessment steps.
    - From the Product Catalog Management app’s home page, click **Create Form**. Then select the assessment questions and define the assessment steps.
    
    See [Create a Form](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_a_form.htm&type=5&language=en_US).
2. Click **Build Omniscript**.
3. In the Select Discovery Framework Usage Type window, select **Guided Product Selection** and then click **Save**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)
    
    Important When users use guided product selection, only activated forms whose usage type is Guided Product Selection appear.
    
    The form is created and appears on the Omniscripts tab.

## Configure and Deploy a Form

1. From the Product Catalog Management app’s home page, click **Omniscripts**.
2. To add a description that appears to users when they use Guided Product Selection, click **Edit** and then enter a description.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note All the Omniscript forms are available to users from all the catalogs. So, in the description, it’s recommended that you specify the name of the catalog from which a form must be used.
3. Configure the Omniscript form to specify the necessary logic. See [Build the Layout of a Form](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_build_the_layout_of_a_form.htm&type=5&language=en_US).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)
    
    Important We recommend that you configure logic such that a maximum of 5 questions appear to users at run time.
4. For each step, in the Step Properties section of the Properties tab, deselect **Allow Save for Later**.
    
    At run time, Guided Product Selection doesn’t support saving partially complete Omniscript forms and completing them later.
5. Delete the **Save-Responses** remote action element.
6. From the Build tab, in the Omniscript section, drag the **ProductGuidedSelectionIntegration** Omniscript to the canvas and ensure that it’s the last element.
    
    The ProductGuidedSelectionIntegration Omniscript saves responses, and makes sure that the message framework and remote class are configured properly.
7. If needed, preview the form. See [Preview a Form](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_preview_a_form.htm&type=5&language=en_US).
8. Activate and deploy the form. See [Activate and Deploy the Form](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_preview_a_form.htm&type=5&language=en_US).

After the form is activated and deployed, it’s available to users when they click the Guide Me button on the Product List component. For example, users click the View Catalogs quick action to open the Product List component, and then click the Guide Me button to access the forms.