---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 754badfbe7326a232784779e8682b1e50f22bae77bc58dd5bf01c44fc07854c7
title: Create and Assign an Opportunity Management Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_and_assign_an_opportunity_management_permission_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_and_assign_an_opportunity_management_permission_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c1c2909dee8cfd5fe4bd4a2287234490709f6d212447bd1f2ffa309f249615d
description: Create and assign a permission set to give users access to the Opportunity Management features.
products:
  - Education
release: "264"
---
# Create and Assign an Opportunity Management Permission Set

Create and assign a permission set to give users access to the Opportunity Management features.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To create and assign a permission set: | Education Cloud Full Access |

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. For Education Cloud Full Access permission set, click **Clone**.
3. Enter a label for your opportunity management permission set, and then press Tab to automatically populate the API name.
    
    For example, enter Education Cloud Full Access + Opportunity Management.
4. Save your changes.
5. Click your new permission set.
6. Click **Object Settings**.
7. Click **Academic Interests**, and then click **Edit**.
8. In Tab Settings, select **Visible**.
9. For Object Permissions, select **Read**, **Create**, and **Edit**.
10. For Field Permissions, select **Edit Access**.
11. Save your changes.
12. Next to Academic Interests, click ![Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/actionsmenu.png), select **Learning Programs**, and then click **Edit**.
13. For Field Permissions, select **Edit Access** for these fields.
    
    - Create Opportunity Record
    - Group Opportunities
    - Product
14. Save your changes.
15. Next to Learning Programs, click ![Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/actionsmenu.png), select **Opportunities**, and then click **Edit**.
16. In Tab Settings, select **Visible**.
17. For Object Permissions, select **Read**, **Create**, **Edit**, and **Delete**.
18. For Field Permissions, select **Edit Access** for these fields.
    
    - Account Name
    - Amount
    - Close Date
    - Description
    - Stage
19. Save your changes.