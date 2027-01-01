---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d608070045efa1d9db94a9fbe0631092263a9e8867ffee91a64d325847b7450
title: Calculation of Optimization Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_mark_media_planning_center_app_calculations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_mark_media_planning_center_app_calculations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8aa176954298f9ff72a3abb3bba4d89b04e1915cddf1f3ced5724d9afa6b543a
description: The Media Planning Center performs a calculation to determine the performance of a specific dimension in terms of past performance and planned budget. It uses a scatter plot quadrant display to perform this calculation.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Calculation of Optimization Recommendations

The Media Planning Center performs a calculation to determine the performance of a specific dimension in terms of past performance and planned budget. It uses a scatter plot quadrant display to perform this calculation.

At any particular point in time, the display shows a selected KPI against a certain dimension associated with the KPI in question and uses this logic.

- The average cost per unit (based on the previous year’s activity) is calculated. The maximum result achieved for this calculation makes the extremity value on the Y-axis with 0 being the lowest value.
    
    ![extremity 0 axis](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_media_planning_run_calculation1.png)
- At the same time, it also takes the highest budget value for the same entities and makes that the extremity on the X-axis, with 0 being the minimum.
    
    ![x axis 0](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_media_planning_run_calculation2.png)
- Any average cost per unit that’s below the median is considered ‘cost-effective’, and any that’s above is considered too expensive. Likewise, any budget above the median is considered to be on the high side, and any that’s below is considered to be on the low side.
- Any entity that’s recognized as being cost-effective yet budgeted on the low side, is considered to be badly budgeted. In this example, the entity has already proven itself to be cost-effective so it makes sense to budget it relatively high. The Media Planning Center recommends considering spending more on something that has a proven track record of being cost-effective, therefore the entity is moved to the adjacent quadrant:
    
    ![adjacent quadrant](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_media_planning_run_calculation3.png)
- Similarly, any entity that’s recognized as being expensive yet budgeted on the high side, is also considered to be badly budgeted. This entity has already proven itself to not be cost-effective, so it’s recommended to budget it relatively low.
    
    ![budget low](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_media_planning_run_calculation4.png)

Here’s a summary of the sweet spots and danger zones:

![sweet spot danger zone](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_media_planning_run_calculation5.png)