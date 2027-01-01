---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 008c9c8cf33792d94bb7a1bf20b9b81727e8446a0c27f0877b04b4fef4827227
title: "OM Standard: Optimize Large Order Submission with OrderSubmitMode"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_om_standardoptimize_large_order_submission_with_ordersubmitmode_238943.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_om_standardoptimize_large_order_submission_with_ordersubmitmode_238943.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1fb1b2545bd5382f72601255185473d1b9c0ddfebe59e7c31241e69f248ed60
description: If large orders are failing when submitted, a possible solution is to change the OrderSubmitMode custom setting from Synchronous to Queueing.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# OM Standard: Optimize Large Order Submission with OrderSubmitMode

If large orders are failing when submitted, a possible solution is to change the **OrderSubmitMode** custom setting from **Synchronous** to **Queueing**.

When **OrderSubmitMode** is set to Queueing, OM processes decomposition and orchestration plan composition separately, rather than try to complete them both at the same time. This separation results in smaller processes and fewer failures.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

Queueing mode uses more asynchronous calls than the default Synchronous mode. These calls are currently limited to 250,000 per day for most orgs (if your org has more than 1250 licenses, then more calls are allowed). If you're concerned about how many calls your org is making, consider leaving Order SubmitMode on its default of **Synchronous**. For details about Salesforce governor limits, see: [Execution Governors and Limits](https://developer.salesforce.com/docs/atlas.en-us.234.0.apexcode.meta/apexcode/apex_gov_limits.htm)

1. In the Lightning environment, click the Settings gear icon, then click Setup.
    
    ![An image of the Setup button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-setup_btn_setup_sel.png)
2. In the **Quick Find** field, type Custom Settings, then click **Custom Settings**.
3. In the **Custom Settings** page, find **XOMSetup** and click the **Manage** link next to it. If you don't see XOMSetup, then click the **X** from among the letters at the top of the screen to filter out most of the options.
    
    ![The Custom Settings screen, with arrows pointing to the X navigation aid and the XOMSetup list item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/ompl_xom_setup.png)
4. Next to **OrderSubmitMode**, click the **Edit** button.
    
    ![The Custom Setting window, with OrderSubmitMode highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_ordersubmitmode.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    If the custom setting isn't there, you can add it. See
5. In the **XOM Setup Edit** window, in the **Value** field, type Queueing, then click **Save**.
    
    ![The XOMSetup Edit screen, editing OrderSubmitMode, with the Value field highlighted and the word Queueing in the field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_ordersubmitmode_edit.png)

Order Management processes orders in a queue, rather than all at one time. Large orders often experience fewer errors.