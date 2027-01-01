---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89aff9f6301bf0d3ec35bffb4a20ae48aa72ad7f2a727e71ddf82a28e3c2d0dc
title: Set Up Loyalty Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/set_up_loyalty_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.set_up_loyalty_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86171beb22ba402db11bc2b40eb37b58330fafdafb3131d30a5dd113f230e31d
description: You can provide an efficient process for customer recognition, rewards, and experiences by setting up end-to-end Loyalty Processes.
products:
  - Loyalty Management
release: "264"
---
# Set Up Loyalty Processes

You can provide an efficient process for customer recognition, rewards, and experiences by setting up end-to-end Loyalty Processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

Set up Loyalty Processes that include these actions.

 
| Loyalty Processes | Actions |
| --- | --- |
| Member Enrollment Bonus | Awards points for joining the program or referring new members to the program. |
| Accruals | Awards points based on the eligibility criteria. |
| Redemptions | Deducts points when members redeem points for a service. |
| Point Expiry | Deducts points based on the expiration model. |
| Reset Qualifying Points | Resets a member’s qualifying points on the reset date. The reset date can be a fixed or an anniversary date. |
| Points Balance | Updates the points of accrual, redemption, or expiry in the points balance. |
| Tier Assessment | Measures the tier points and changes the tier. |

You can also create business processes specific to your organization in Flows and Process Builder. To trigger business processes in real time, create flows or processes that run whenever a record is created or updated. For example, you can trigger a flow or a process when a Transaction Journal is created.

- **[Key Components](https://help.salesforce.com/s/articleView?id=xcloud.key_components.htm&release=264.0.0&type=5)**  
    Get to know the key components of loyalty processes.
- **[Flow Builder Actions for Loyalty Management](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_flow_actions.htm&release=264.0.0&type=5)**  
    Loyalty Management provides a list of Flow Builder actions that you can use to automate processes for your loyalty program.
- **[Member Enrollment Bonus](https://help.salesforce.com/s/articleView?id=xcloud.member_enrollment_bonus.htm&release=264.0.0&type=5)**  
    To increase the engagement with the loyalty program, you can define an enrollment bonus for all the members who join the loyalty program of your organization. You can also reward points to members for referring members to your organization. The work flow for enrollment bonus is defined using Flows.
- **[Accrual Process](https://help.salesforce.com/s/articleView?id=xcloud.accrual_process.htm&release=264.0.0&type=5)**  
    Accrual transactions occur when a member performs an activity that earns them points. For example, an activity can be a product purchase from a host business or partner, a bonus, or any other business interaction. The business is responsible for payment when the member redeems or makes a claim for rewards.
- **[Redemption Process](https://help.salesforce.com/s/articleView?id=xcloud.redemption_process.htm&release=264.0.0&type=5)**  
    A redemption transaction occurs when a member redeems non-qualifying points for an award. It’s a real-time process, where the member’s points are deducted from their point balance. You can define redemption processes in Flow using Loyalty Actions or in Apex using Loyalty APIs.
- **[Data Processing Engine Definitions for Loyalty Management](https://help.salesforce.com/s/articleView?id=xcloud.data_processing_engine_jobs.htm&release=264.0.0&type=5)**  
    Loyalty App provides out-of-the-box templates that can process high-volume jobs. These templates help calculate the point balance, reset qualifying points, and expire points for your loyalty program members. The out-of-the-box job templates are enabled through Data Processing Engine.
- **[Orchestration of Loyalty Processes](https://help.salesforce.com/s/articleView?id=xcloud.orchestration_of_loyalty_processes.htm&release=264.0.0&type=5)**  
    You can use batch jobs and data processing engine jobs that appear as invocable actions in the Flow and connect all the loyalty processes (Accrual, Redemption, Point Balance, Qualifying Point Reset, Point of Expiry) together. And you can schedule them to run at regular intervals.
- **[Get Member Details from Transaction Journals When Loyalty Management and Rebate Management Are Enabled](https://help.salesforce.com/s/articleView?id=xcloud.member_details_loyalty_rebate_flow.htm&release=264.0.0&type=5)**  
    In Salesforce, if Loyalty Management and Rebate Management both are enabled, the Program Member Id field of the Transaction Journal object works as a polymorphic field. In Flows, you can retrieve the record ID only from polymorphic fields.
- **[Mobile SDK for Loyalty Management](https://help.salesforce.com/s/articleView?id=xcloud.mobile_sdk_ios.htm&release=264.0.0&type=5)**  
    Enhance brand engagement by providing Loyalty Management features on your iOS and Android mobile devices. Use the iOS and Android Mobile Software Development Kit (SDK) for Loyalty Management to build custom mobile applications with immersive member experiences. Elevate member experience and loyalty by providing personalized offers, rewards, and checkouts on mobile devices.