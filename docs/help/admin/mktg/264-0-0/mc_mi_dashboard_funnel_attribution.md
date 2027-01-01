---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 102a93e4434337bf4116052f641eb5b07173a4caab5d91c5e820e162c28fbb65
title: Funnel-Based Attribution Dashboards in Marketing Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_dashboard_funnel_attribution.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_dashboard_funnel_attribution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 051f9493304a1259d1b6bd1f74ff2018e1985a812b662ecc07ffa533114ce7b8
description: The Funnel-Based Attribution dashboards show how customers progress through defined stages in the customer journey, from first engagement to conversion. Unlike touch-based attribution, which measures the contribution of individual marketing interactions to conversions, funnel-based attribution measures how effectively users move from one stage to the next. Use these dashboards to identify where users drop off, understand how marketing drives progression through each stage, and evaluate how channels and campaigns contribute to advancement through the funnel.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Funnel-Based Attribution Dashboards in Marketing Intelligence

The Funnel-Based Attribution dashboards show how customers progress through defined stages in the customer journey, from first engagement to conversion. Unlike touch-based attribution, which measures the contribution of individual marketing interactions to conversions, funnel-based attribution measures how effectively users move from one stage to the next. Use these dashboards to identify where users drop off, understand how marketing drives progression through each stage, and evaluate how channels and campaigns contribute to advancement through the funnel.

## Key concepts

Funnel stages

Defined phases in the customer journey, such as awareness, consideration, and conversion. Funnels consist of a defined sequence of stages that users move through.

Stage progression

The movement of users from one stage to the next in the funnel.

Conversion event

The final stage or outcome used to measure success, such as a purchase or form submission.

Drop-off

The point at which users exit the funnel before converting.

Time to conversion

The time it takes for users to move through the funnel and reach conversion.

## What the dashboard shows

The dashboard reflects your selected conversion event and funnel. Use the dashboard to:

- Compare stage conversion rates: Evaluate how effectively users progress from one funnel stage to the next.
- Identify drop-off points: Understand where users leave the funnel and at what volume.
- Analyze channel performance by stage: Evaluate how individual channels drive progression through each stage of the funnel.
- Assess campaign contribution: Compare how campaigns influence movement through the funnel.
- Measure time to conversion: Understand how long users take to progress through the funnel and identify where delays occur.
- Evaluate stage efficiency: Identify which stages have the greatest impact on overall conversion.

## When to use

Use the Funnel-Based Attribution dashboard when:

- Your customer journey follows a defined sequence of stages and you want to measure progression through each one, not just which touchpoints received credit.
- You need to pinpoint where in the journey users are dropping off, rather than understanding which interactions influenced conversion.
- Stage-to-stage conversion rates are the primary metric your team uses to evaluate performance.
- You want to understand how long customers take to move from first engagement to conversion.

## Use case

Maya, a demand generation manager, needs to understand why her campaign is generating awareness but not converting. She suspects users are dropping off somewhere in the middle of the funnel.

She opens the Funnel-Based Attribution dashboard for her conversion event and reviews stage-to-stage conversion rates. She sees a significant drop-off between the consideration and decision stages, with notably longer time to conversion for users coming from display ads.

Based on this, Maya focuses on the consideration-to-decision transition. She uses the dashboard to identify which campaigns and channels are most effective at moving users through this stage, then prioritizes those with stronger movement and adjusts her messaging accordingly.

#### See Also

- [Configure a Multi-Touch Attribution](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_mta_configure.htm&release=264.0.0&type=5 "Configure how engagement signals distribute conversion credit to evaluate the customer journey.")
- [Touch-Based Attribution Dashboards in Marketing Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_dashboard_touch_attribution.htm&release=264.0.0&type=5 "Touch-based attribution shows how individual marketing interactions contribute to conversions across customer journeys. While funnel-based attribution tracks journey stages, touch-based attribution compares models and shows which channels and campaigns influence conversions across the customer journey and shape outcomes. Cross-Channel Path Exploration complements this view by showing the order of channels in each customer journey. Use the Path Exploration tab to identify common paths and drop-off points.")