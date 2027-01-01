---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9469d4111fef91c583d794336535cb39529ea8468a76cebb1f3d075b0772dbcf
title: Set Up Service AI Adoption and Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_ai_adoption_analytics_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_ai_adoption_analytics_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7be52adaa3f909f0b377e7e7004aa083a015c824ca1ebf9f83077f4ff5e13960
description: Use the Service AI Adoption and Analytics setup page to walk through the steps for Data 360 prerequisites, installation prerequisites, and then install Service AI Adoption and Analytics.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Set Up Service AI Adoption and Analytics

Use the Service AI Adoption and Analytics setup page to walk through the steps for Data 360 prerequisites, installation prerequisites, and then install Service AI Adoption and Analytics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70465e58">Permission Sets
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70465e58 ">To manage <span>Data 360</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70465e58 ">
              <p>Data Cloud Architect permission set</p>
              <p>OR</p>
              <p>Data Cloud User permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Data Cloud One User permission set for companion orgs</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70465e58 ">To install the Service AI Adoption and Analytics app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70465e58 ">Service AI Unified Analytics User permission set</td>

          </tr>

        </tbody>
      </table>

Before starting these steps, make sure that you have:

- Enabled and set up Data 360. For more information, see [Set Up and Maintain Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_product_considerations.htm&type=5&language=en_US).
- The Einstein Unified Analytics permission set license provisioned in your org.

From Setup, in the Quick Find box, enter Service AI Adoption and Analytics, and then select **Service AI Adoption and Analytics**. This setup page leads you through everything you must do for the successful installation of Service AI Adoption and Analytics.

As you progress through these setup steps, refresh the page to update the steps that are complete.

1. **[Create a Data 360 Salesforce CRM Connection for Service AI Adoption and Analytics](https://help.salesforce.com/s/articleView?id=service.service_ai_adoption_analytics_data_cloud_connect.htm&release=264.0.0&type=5)**  
    Before installing the Feature Usage data kit and Service AI Adoption and Analytics, connect Data 360 to Service Cloud.
2. **[Enable Service Cloud Features for Service AI Adoption and Analytics](https://help.salesforce.com/s/articleView?id=service.service_ai_adoption_analytics_enable_service_features.htm&release=264.0.0&type=5)**  
    For Service AI Adoption and Analytics to work as expected, turn on the specific Service Cloud AI features.
3. **[Install the Service Data Kit](https://help.salesforce.com/s/articleView?id=service.service_ai_adoption_analytics_install_service_data_kit.htm&release=264.0.0&type=5)**  
    The Service data kit includes the Service data bundle based on your setup. These bundles provide the necessary data streams, data model objects, and data mappings for Service AI Adoption and Analytics.
4. **[Install the Feature Usage Data Kit for Service AI Adoption and Analytics](https://help.salesforce.com/s/articleView?id=service.service_ai_adoption_analytics_install_feature_usage_data_kit.htm&release=264.0.0&type=5)**  
    The Feature Usage data kit includes the necessary data streams, data model objects, and data mappings for Service AI Adoption and Analytics.
5. **[Publish Feature Usage Events to Data 360](https://help.salesforce.com/s/articleView?id=service.service_ai_adoption_analytics_publish_feature_usage_events.htm&release=264.0.0&type=5)**  
    To send feature usage events to Data 360 from apps set up to send these events, turn on Feature Adoption Analytics.
6. **[Assign Admin Permission Sets](https://help.salesforce.com/s/articleView?id=service.service_ai_adoption_analytics_assign_admin_permission_sets.htm&release=264.0.0&type=5)**  
    To install the Service AI Adoption and Analytics app, assign the correct permissions to the admin user.
7. **[Enable Einstein Generative AI Audit and Feedback](https://help.salesforce.com/s/articleView?id=service.service_ai_adoption_analytics_enable_audit_feedback.htm&release=264.0.0&type=5)**  
    To ensure the Service AI Adoption and Analytics dashboard reports accurate ESAT KPI metrics, enable audit and feedback data in Einstein setup. Otherwise, these metrics might be incomplete or missing.
8. **[Install the Service AI Adoption and Analytics App](https://help.salesforce.com/s/articleView?id=service.service_ai_adoption_analytics_install_app.htm&release=264.0.0&type=5)**  
    After your AI for Service Cloud data is ingested into Data 360 and Tableau Next is enabled, you’re ready to install the Service AI Adoption and Analytics app.
9. **[Assign Service AI Adoption and Analytics User Permissions](https://help.salesforce.com/s/articleView?id=service.service_ai_adoption_analytics_assign_user_permissions.htm&release=264.0.0&type=5)**  
    Give users access to the Service AI Adoption and Analytics dashboard by assigning them the correct permissions.