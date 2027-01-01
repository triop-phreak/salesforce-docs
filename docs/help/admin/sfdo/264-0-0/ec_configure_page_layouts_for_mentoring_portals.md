---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba85bf401e032a4590d54f425f1b49eca7c8c91f82a8f09c5149651e04e252fe
title: Configure Page Layouts for Mentoring Portals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_configure_page_layouts_for_mentoring_portals.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_page_layouts_for_mentoring_portals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4203a9a4d2ce659babd09f2fd96ce4fd8bb600e17b12aff6192d426afa8ab76e
description: Configure the objects and page layouts that support your Education Cloud Mentoring portal.
products:
  - Education
release: "264"
---
# Configure Page Layouts for Mentoring Portals

Configure the objects and page layouts that support your Education Cloud Mentoring portal.

 
| User Permission Needed |   |
| --- | --- |
| To create and assign page layouts: | Education Cloud Full Access |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

- **[Create and Assign an Interaction Page Layout](https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_page_layouts_for_mentoring_portals.htm&release=264.0.0&type=5)**  
    Create page layouts for mentors and mentees to see details of an interaction, such as a meeting, phone call, or video conference.
- **[Create and Assign an Interaction Summary Page Layout](https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_page_layouts_for_mentoring_portals.htm&release=264.0.0&type=5)**  
    Create page layouts for mentors and mentees to see a summary of an interaction.
- **[Create and Assign a Provider Offering Layout for Mentees](https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_page_layouts_for_mentoring_portals.htm&release=264.0.0&type=5)**  
    Set up the Provider Offering object to show details that are applicable to the mentee.

## Create and Assign an Interaction Page Layout

Create page layouts for mentors and mentees to see details of an interaction, such as a meeting, phone call, or video conference.

1. From Setup, in Object Manager, click **Interaction**.
2. Click **Page Layouts**, and then click **New**.
3. From Existing Page Layout, select **Interaction Layout**.
4. In Page Layout Name, enter Mentor Interaction Layout.
5. Save your changes.
6. For Interaction Detail, have only these fields.
    1. Name
    2. Interaction Type
    3. Start Time
    4. End Time
7. Remove all related lists except for Interaction Summaries.
8. On Interaction Summaries, click ![Related List Properties icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_related_list_properties.png).
9. From Available Fields, add **Title**, **Status**, and **Meeting Notes** to the Selected Fields list.
10. For the mentee interaction page layout only, click **Buttons**, and then deselect **New**.
11. Click **OK**.
12. Save your changes.
13. Click **Page Layout Assignment**, and then click **Edit**.
14. Select your mentor user profile.
15. From Page Layout to Use, select **Mentor Interaction Layout**, and then save your changes.
16. Similarly, create and assign a page layout for the mentee.

## Create and Assign an Interaction Summary Page Layout

Create page layouts for mentors and mentees to see a summary of an interaction.

1. From Setup, in Object Manager, click **Interaction Summary**.
2. Click **Page Layouts**, and then click **New**.
3. From Existing Page Layout, select **Interaction Summary Layout**.
4. In Page Layout Name, enter Mentor Interaction Summary Layout.
5. Save your changes.
6. For Interaction Summary Detail, have only these fields.
    1. Title
    2. Interaction
    3. Related Record
    4. Status
    5. Meeting Notes
7. Remove all related lists from the page layout.
8. Save your changes.
9. Click **Page Layout Assignment**, and then click **Edit**.
10. Select your mentor user profile.
11. From Page Layout to Use, select **Mentor Interaction Summary Layout**, and then save your changes.
12. Similarly, create and assign a page layout for the mentee.

## Create and Assign a Provider Offering Layout for Mentees

Set up the Provider Offering object to show details that are applicable to the mentee.

1. From Setup, in Object Manager, click **Provider Offering**.
2. Click **Page Layouts**, and then click **Provider Offering Layout**.
3. Next to Save, click ![Actions Menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/actionsmenu.png)and then select **Save As**.
4. In Page Layout Name, enter Mentee Provider Offering Layout.
5. Remove all buttons from the Salesforce Mobile and Lightning Experience Actions and Provider Offering Detail sections.
6. Click **Related Lists**, and then remove all related lists from the page layout.
7. Save your changes.
8. Click **Page Layout Assignment**, and then click **Edit**.
9. Select your mentee user profile.
10. From Page Layout to Use, select **Mentee Provider Offering Layout**, and then save your changes.