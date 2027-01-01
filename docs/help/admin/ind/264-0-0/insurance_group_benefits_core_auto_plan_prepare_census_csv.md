---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af245d76d883cc45bc85c3862eb7f0c096603355ce23c3fae4c13f342f4ee979
title: Prepare a Census CSV for Automated Plan Assignment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_auto_plan_prepare_census_csv.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_prepare_census_csv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e25220a43aa4ebef0e45350054e38de32e32a1ed58bc614e5b557df769354e9c
description: Structure the census CSV to use automated plan assignment, with options to include explicit plan overrides for individual members.
products:
  - Insurance
release: "264"
---
# Prepare a Census CSV for Automated Plan Assignment

Structure the census CSV to use automated plan assignment, with options to include explicit plan overrides for individual members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Keep these guidelines in mind:

- Don't include an extra empty line at the end of the CSV file.
- Remove trailing spaces before commas in all column headers.
- The Override Type column controls how the system processes each member row. If the column is omitted, all members default to standard contract assignment.
- To specify different coverages for the same plan, use a pipe separator (|) in the plan column value.
- If you include a plan in the CSV that doesn't have a contract group plan and the member's Override Type Configuration is Override Plans and Attributes, the system creates one automatically. Otherwise, the plan is flagged in the error CSV.
- The system uses First Name, Last Name, and Email to identify members. Provide unique values for these fields to avoid matching errors.

For a description of each override type, see the Override Types section in [How Automated Plan Assignment Works](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_how_it_works.htm&release=264.0.0&type=5 "Automated plan assignment reads contract group plans, applies group class eligibility, and creates Group Census Member plans without requiring plan data in the census upload.").

1. Create your CSV with member personal information columns (First Name, Last Name, Email, and any other required fields).
2. If all members should use contract-assigned plans, omit plan category columns.
3. For members who need specific plan selections, add the plan category column. The column header must match the Type field of the product (for example, Medical for a Medical product).
4. For members who need specific plan selections or attribute customizations, add an Override Type column:
    - Enter Override Plans and Attributes for members who need an off-contract plan or a plan from a different group class.
    - Enter Override Attributes for members who should keep their contract plan but need specific attribute values customized.
    - Leave the cell blank or enter Default for members who should receive standard contract assignment.
5. For dependent rows, include the association with primary member. Leave plan columns blank if the dependent should inherit from the primary member.