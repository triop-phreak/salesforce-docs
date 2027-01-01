---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a813703fb1176244f23fb2bb435d53efb3a138c0b35d066427cfcfd01a2e0928
title: Replace the Data Source on the FlexCard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_replace_the_data_source_on_the_flexcard_649682.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_replace_the_data_source_on_the_flexcard_649682.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b96cc50773b861a25628fbb839e9339671f9e4935a5ec42b497b8fe3131330df
description: "If you need to, you can replace the data source on a FlexCard with another data source:"
products:
  - Insurance
release: "264"
---
# Replace the Data Source on the FlexCard

If you need to, you can replace the data source on a FlexCard with another data source:

1. Deactivate the FlexCard.
2. On the FlexCard for the component you're managing, on the right pane click **Setup**.
3. Scroll down to **Data Source**. In the **Data Source Type** menu, choose a type.
4. Depending on the **Data Source Type** you chose, fill out the name of the data source and additional inputs and options as needed.
5. (Optional) In the **Test Parameters** section, enter **Keys** and **Values** that will let you test this FlexCard.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)
    
    Tip
    
    We recommend that you set up **Test Parameters** if your data source takes parameters. Elements like **Field**, **Action**, and **Condition** all reference data from the data source. When you can see real data pulled into the FlexCard, it's much easier to compose and edit the FlexCard in the Designer.
    
    Test parameters don't affect the runtime or preview of a component.
6. Click **Save & Fetch**.
7. Activate the FlexCard.