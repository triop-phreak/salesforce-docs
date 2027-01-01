---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ad5b79656218fde26ce0de74e148c6154a9003eed7a3fcfd7ddd7b0f12ca793
title: Control Access to Education Portal Elements with Audiences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_control_access_to_education_portal_elements_with_audiences.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_control_access_to_education_portal_elements_with_audiences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c31fa73edd666fef2dd70bebeab66ca7132d86b76b876257dc1369c02d491a3
description: The Education Portal template includes applicant, student, and alumni components by default. To provide tailored, relevant experiences for all your portal users, you can make portal pages and components visible only to certain audiences.
products:
  - Education
release: "264"
---
# Control Access to Education Portal Elements with Audiences

The Education Portal template includes applicant, student, and alumni components by default. To provide tailored, relevant experiences for all your portal users, you can make portal pages and components visible only to certain audiences.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permisions Needed |   |
| --- | --- |
| To control access to education portal elements: | Education Cloud Full Access |

These steps walk you through how to create an audience on the New Audience window, which you can open from the Assign Audience window in Experience Builder. You can access the Assign Audience window from a page variation, branding set, or component. To learn how to go to the Assign Audience and New Audience windows from those different locations, see:

- [Assign an Audience to a Branding Set](https://help.salesforce.com/s/articleview?id=experience.networks_audiences_branding_sets.htm&type=5)
- [Assign an Audience to a Component](https://help.salesforce.com/s/articleview?id=experience.networks_audience_component.htm&type=5)
- [Assign an Audience to a Component Variation](https://help.salesforce.com/s/articleview?id=experience.networks_personalize_components.htm&type=5)
- [Assign an Audience to a Page Variation](https://help.salesforce.com/s/articleview?id=experience.networks_audiences_page_variations.htm&type=5)

1. On the Assign Audience window, click **New Audience**.
2. Enter an audience name.
3. For Criteria Type, select **Permission**. Then click **Standard**.
    
    ![The New Audience window, showing where to select "Permission, Standard"](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/permission_standard.png)
4. Choose **Alumni Community Pages**, **Applicant Community Pages**, or **Student Community Pages** to include users with the applicable system permissions in the audience.
    
    ![The New Audience window, showing where to select a system permission](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/permission_standard_alumni.png)
5. From Operator, select **Equals**.
6. From Value, choose **true**.
7. Save your changes.

See Also

[Create an Audience for an Aura Site](https://help.salesforce.com/s/articleview?id=experience.community_builder_page_visibilty_manage.htm&type=5)