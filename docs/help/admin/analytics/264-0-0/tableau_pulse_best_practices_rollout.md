---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9ad7b8951e15e2c90a9e5807ca43699f2d8929cda460d3b606f90c184aaa721
title: Best Practices for Rollout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tableau_pulse_best_practices_rollout.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tableau_pulse_best_practices_rollout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3111fc835a8bedd8bc23584e3686d8ed0f60a3c57a604a42ec94477d8caf92d8
description: Apply best practices throughout your Tableau Pulse journey.
products:
  - Tableau
release: "264"
---
# Best Practices for Rollout

Apply best practices throughout your Tableau Pulse journey.

Follow these best practice procedures and resources.

- Validate your Metric configuration
    - Test the configuration by validating that the metrics are accurately calculated, displayed correctly, and accessible to the intended users.
- Add users as followers to Metrics
    - Use the Pulse UI and [manually add individuals.](https://help.tableau.com/current/online/en-us/pulse_explore_metrics.htm#:~:text=or%20apply%20filters-,Follow%20metrics,-Customize%20your%20home)
    - [Set up User Groups](https://help.tableau.com/current/online/en-us/to_add_users_groups.htm)
        - After your metric definitions are built and related metrics are set up, you’ll need to identify which users need to be added to each metric. Depending on how users are managed in your Tableau Cloud environment, it might help to create User Groups since Pulse allows you to add a group as a follower to a metric.
    - Use the [REST API](https://help.tableau.com/current/api/rest_api/en-us/REST/TAG/index.html#tag/Pulse-Methods/operation/PulseSubscriptionService_BatchCreateSubscriptions) to add a batch of users to a metric.
- Host an Enablement Session for End Users
    - Deliver an overview of Pulse and train your end users on the use case and share best practices for effectively integrating the tool into their flow of work. End users can learn more by taking Pulse [Trailhead](https://docs.google.com/document/d/1AOiuf-1YJ0frrsKUEXNHY1I_LTfm1zAY44q8onzvA5c/edit?pli=1&tab=t.0#heading=h.1coh3zl8tdro) courses.
- Encourage users to explore Pulse
    - [Explore metrics in detail](https://help.tableau.com/current/online/en-us/pulse_explore_metrics.htm#explore-metrics-in-detail-adjust-the-time-range-or-apply-filters), adjust the time range, apply filters, and follow.
    - Set up [Metric Digests](https://help.tableau.com/current/online/en-us/pulse_explore_metrics.htm#manage-your-tableau-pulse-digest) for Email and Slack.
    - Set Pulse as their start page in [Tableau Mobile.](https://help.tableau.com/current/mobile/mobile-user/en-us/tableau_mobile_get_started.htm?_gl=1*1f7m1tb*_ga*MjAzNDI4ODgzNy4xNzI2NDkzNzI2*_ga_8YLN0SNXVS*MTcyNzM2ODE1Ni4yNy4xLjE3MjczNjgxNzIuMC4wLjA.)
- [Certify your Pulse Metrics with a Pulse HQ](https://public.tableau.com/app/profile/tableausalesstrategy/viz/CertifiedPulseMetricLaunchPad/TemplatePulseHQ)
    - Help new Pulse users know what metrics to get started with, preventing the need for an analyst to set up folks individually or what can't be done with user groups.
    - Ensures consistency and accuracy by displaying only verified metrics for specific departments or user groups - feel free to copy and make multiple versions for each of your departments: Sales, Marketing, Operations or more!
    - This ensures data stays relevant and up-to-date as business needs evolve, easily add new metrics, explore adding additional messaging, links to documentation, or information as you see fit for the audience.
- [Pulse Rollout Template](https://docs.google.com/document/u/0/d/1lOmrsC_Lwxc6NM3DQdrJmJJcuf7-b_e2EogKEGntTOI/edit)
    - Make a copy of this template to outline a holistic Pulse rollout plan.