---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1758fd7a08285f951432e0e9a013a660e3387ccd6d6f9150e7908bfafd84d65
title: "EDU Cloud: Assign Case Teams for Veterans and International Students"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_assign_case_teams_for_veterans_and_international_students.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_assign_case_teams_for_veterans_and_international_students.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff33453733809f6b12623183f489ce00c7c31802ba57408b24666bdd284646fb
description: Automatically assign an academic support team to students who are military veterans or international students.
products:
  - Education
release: "264"
---
# EDU Cloud: Assign Case Teams for Veterans and International Students

Automatically assign an academic support team to students who are military veterans or international students.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To assign case teams to veterans or international students: | Education Cloud Full Access |

- **[Before You Begin](https://help.salesforce.com/s/articleView?id=sfdo.ec_assign_case_teams_for_veterans_and_international_students.htm&release=264.0.0&type=5)**  
    Create a support process and case record types for veterans and international students.
- **[Update Flow Elements](https://help.salesforce.com/s/articleView?id=sfdo.ec_assign_case_teams_for_veterans_and_international_students.htm&release=264.0.0&type=5)**  
    Add a case record type and predefined case teams to the EDU Cloud: Assign Case Teams for Veterans and International Students flow.

## Before You Begin

Create a support process and case record types for veterans and international students.

See [Before You Begin: Create a Support Process and Case Teams](https://help.salesforce.com/s/articleView?id=sfdo.ec_automate_case_creation_and_assignment.htm&release=264.0.0&type=5 "Use Education Cloud flow templates to automate case creation and resolution, and to assign support staff to students.").

## Update Flow Elements

Add a case record type and predefined case teams to the EDU Cloud: Assign Case Teams for Veterans and International Students flow.

### Add Case Record Type

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open your copy of the EDU Cloud: Assign Case Teams for Veterans and International Students flow.
3. Click **Get Student Case**, and then click **Edit Element**.
4. Click **Add Field** and select **RecordTypleId**.
5. In the Value field, enter the ID of the Case record type that you previously created. See [Find the ID of a record type](https://help.salesforce.com/s/articleview?id=000384487).
6. Click **Done**.

### Update Predefined Case Team Elements

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open your copy of the EDU Cloud: Create Related Case for New Individual Application flow.
3. Click **Get Veteran Case Team**, and then click **Edit Element**.
4. For Filter Predefined Case Team Records, set your filtering conditions.
    
    1. Field: Enter Name.
    2. Operator: Select **Equals**.
    3. Value: Enter the name of the predefined case team that you want.
5. Click **Done**.
6. Repeat this process for the **Get International Case Team** element.