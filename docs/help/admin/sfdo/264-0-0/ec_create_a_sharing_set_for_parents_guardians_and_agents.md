---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5369a9984a40bb23e4305b3aca347cebea33fd1cfee75a61eff7f70beca950a9
title: Create a Sharing Set for Third-Party Representatives
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_a_sharing_set_for_parents_guardians_and_agents.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_a_sharing_set_for_parents_guardians_and_agents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88883d11ab99e17f4b9725c5481ac3aa12df6883209116eebc15c3932d0cf3d9
description: Create a sharing set for users who apply on behalf of an applicant, such as parents, guardians, or commissioned agents.
products:
  - Education
release: "264"
---
# Create a Sharing Set for Third-Party Representatives

Create a sharing set for users who apply on behalf of an applicant, such as parents, guardians, or commissioned agents.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To create a sharing set for third parties: | Education Cloud Full Access |

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **Settings**.
2. Under Sharing Sets, click **New**.
3. Enter a label for the sharing set, such as K-12 Applicant Sharing. Press **Tab** to automatically fill the Sharing Set Name field.
4. For Available Profiles, add your third-party applicant profiles to the Selected Profiles column.
5. For Objects, add these objects to the Selected Objects column.
    
    - Individual Application
    - Individual Application Task
    - Person Education
    - Person Employment
    - Person Examination
6. Under Configure Access, for Individual Application, click **Set Up**.
7. Select these mapping values:
    
    - For User, select **Contact.RelatedAccount**.
    - For Target Account, select **Account**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
        
        Note Select **IndividualApplication.Account** when you configure access for Individual Application Task.
    - For Access Level, select **Read/Write**.
8. Click **Update**.
9. Similarly, configure access for the remaining objects.
10. Save your changes.

To share a student's application records with parents or third parties, make sure the Contact and Account lookup fields are populated on the Application Decision, Person Education, Person Employment, and Person Examination records.