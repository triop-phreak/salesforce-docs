---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e93d63e267719a52673fc50d320f8ee1497d8455192159a7bd861efac3213e0
title: Set Up Mentoring Facilitators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_mentoring_facilitators.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_mentoring_facilitators.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d9c8ccc1f054c1793c0985cb7097d54b862c1a9f6c03ad4abecc685814f2dd5
description: Create a permission set and set sharing rules to provide mentoring facilitators with the access that they need to support your mentoring program.
products:
  - Education
release: "264"
---
# Set Up Mentoring Facilitators

Create a permission set and set sharing rules to provide mentoring facilitators with the access that they need to support your mentoring program.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To manage Mentoring facilitators: | Education Cloud Full Access |

## Create Permission Set for Mentoring Facilitators

1. From Setup, in the Quick Find box, enter Users, and then select **Permission Sets**.
2. In Education Cloud Full Access permission set, click **Clone**.
3. Enter a label and an API name for your mentoring facilitator permission set.
4. Save your changes.
5. Click your mentoring facilitator permission set.
6. Click **App Permissions**.
7. Click **Edit**, select **Run Flows**, and then save your changes.
8. Click **Permission Set Overview**, and then click **Object Settings**.
9. Click **Action Plans**, and then click **Edit**.
10. From Object Permissions, select **View All Records**.
11. Save your changes.
12. Similarly, set permissions for these objects.
    
    - Assessment
    - Assessment Question
    - Assessment Question Set
    - Benefit Type
    - Constituent Role
    - Program
    - Provider Offering
    - Unit of Measure

Assign the new permission set to your mentoring facilitator public group.

See Also:

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleview?id=platform.perm_sets_manage_assignments.htm&type=5)

## Create a Public Group for Mentoring Facilitators

1. From Setup, in the Quick Find box, enter Public Groups, and then select **Public Groups**.
2. Click **New**.
3. Enter a label, such as Mentoring Facilitator.
4. From the Available Members list, select the members who you want to assign to the group, and then move them to the Selected Members list.
5. Save your changes.

## Create Sharing Rules for the Mentoring Facilitator

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. For Program Enrollment Sharing Rules, click **New**.
3. In Label, enter Active Program Enrollment Sharing. Press Tab to automatically fill the Rule Name field.
4. Select **Based on criteria** as the rule type.
5. For criteria, set these values.
    
    1. From Field, select **Is Active**.
    2. From Operator, select **equals**.
    3. From Value, select **True**.
6. From Share with, select **Public Groups**, and then select your mentoring facilitators public group.
7. From Access Level, select **Read/Write**.
8. Save your changes.
9. For Benefit Assignment Sharing Rules, click **New**.
10. In Label, enter Benefit Assignment Mentoring. Press Tab to automatically fill the Rule Name field.
11. Select **Based on criteria** as the rule type.
12. For Criteria, set these values.
    
    1. From Field, select **Status**.
    2. From Operator, select **equals**.
    3. From Value, select the status fields.
13. From Share with, select **Public Groups**, and then select your mentoring facilitators public group.
14. From Access Level, select **Read/Write**.
15. Save your changes.
16. For Benefit Type Sharing Rules, click **New**.
17. In Label, enter Benefit Type Mentoring. Press Tab to automatically fill the Rule Name field.
18. Select **Based on criteria** as the rule type.
19. For Criteria, set these values.
    
    1. From Field, select **Status**.
    2. From Operator, select **equals**.
    3. From Value, select the status fields.
20. From Share with, select **Public Groups**, and then select your mentoring facilitators public group.
21. From Access Level, select **Read/Write**.
22. Save your changes.
23. For Document Clause Sharing Rules, click **New**.
24. For Label, enter Document Clause Mentoring. Press Tab to automatically fill the Rule Name field.
25. Select **Based on criteria** as the rule type.
26. For Criteria, set these values.
    
    1. From Field, select **Status**.
    2. From Operator, select **equals**.
    3. From Value, select the status fields.
27. From Share with, select **Public Groups**, and then select your mentoring facilitators public group.
28. From Access Level, select **Read/Write**.
29. Save your changes.