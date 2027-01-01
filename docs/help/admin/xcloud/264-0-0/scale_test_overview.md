---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0bfe843bb200c7256b8dc87180fabaf431386e6d61d653f0b704ef2e911b115
title: Scale Test
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/scale_test_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.scale_test_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7506cabb8d81928900c117e88c4996da3567cf249eede5bc2851159b69c325c
description: Use metrics to plan scale tests. Book a slot in your sandbox instance calendar, and test at production peak load. Compare performance data from recent tests.
products:
  - Cross Cloud
release: "264"
---
# Scale Test

Use metrics to plan scale tests. Book a slot in your sandbox instance calendar, and test at production peak load. Compare performance data from recent tests.

## Access Scale Test

To get access, contact your customer success representative or account executive.

To open the app, click the App Launcher (grid icon, top left), enter Scale Test in the search box, and select **Scale Test**. Use the app tabs to plan tests, run trial runs, book test days, manage workloads, and view results.

You can monitor a running Scale Test without opening the Scale Test app. Headless access supports live Scale Test monitoring. View the RPS trend, detect spikes and drops, and generate test health reports.

## Considerations

- We recommend Scale Test when you're expecting peak production traffic above 120 Requests Per Second (RPS). It lets you validate that your implementation can scale without issues before you go live with a large rollout or peak event.
- Scale Test is available as a paid add-on for customers with a Full Sandbox.
- Even if your production instance doesn't reside on Hyperforce, you can use Scale Test if your sandbox does.
- Scale Test is available in all Hyperforce regions except Singapore.
- During test execution, Scale Test temporarily captures technical data to help you debug scripts, including user credentials, session information, request and response data, and screenshots. Scale Test stores this data in the AWS region where your test runs and automatically deletes it after 30 days for live monitoring data and 180 days for post-test artifacts.
- If MFA is enforced in your sandbox, [allowlist the IP address range](https://help.salesforce.com/s/articleView?language=en_US&id=xcloud.security_networkaccess.htm&type=5) that Scale Test uses to generate traffic.

## Features

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:26.525198938992045%">
          <col style="width:73.47480106100795%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Test Plan Creation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>To create test plans, ask your Salesforce admin to turn on Scale Center in
                  your production org.</li>

                <li>Use this data to plan your scale tests. See how long pages are taking to load
                  and optimize them to reduce Experienced Page Time (EPT). Use the <strong>View Server
                    Side Traffic</strong> feature to get workload metrics such as triggers and platform
                  events. Include these backend operations in your test scripts and test
                  data.</li>

                <li>Users in your users file must be valid sandbox accounts. Dedicated load-test
                  accounts work. They don't need to be real employee accounts. Encrypt the file
                  before committing it to Git.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Test Environment Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Import your JMeter or Playwright workload scripts from GitHub and validate that
              they're ready for testing.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Trial Runs</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Run small baseline tests to validate that your workload scripts accurately
              replicate production behavior and calculate target RPS. A trial run with
              <strong>Available</strong> status within the last 15 days is required before booking.
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Test Scheduler</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>View available test slots and book a slot. During the slot, we upgrade and
                enhance your sandbox infrastructure to match a particular production instance.</p>
              <ul>
                <li>New slot bookings require 2 weeks of notice, based on capacity availability. Cancellations
                  require at least 1 week of notice.</li>
                <li>To see updated bookings after you delete or cancel a scale test, refresh the
                  page.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Load Generation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Run traffic simulations using JMeter or Playwright scripts in a production-like
              sandbox environment to identify governor limit violations and validate app
              performance before peak demand.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Test Execution</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">After the testing slot ends, compare performance metrics from two or three
              recent tests and optimize your next test run. Use the <strong>Open in Scale Center</strong>
              link to access other performance and scale-related insights. Test Execution also
              contains an optional checklist of tasks that you can use to prepare for future
              testing.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Live Monitoring</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">During an active test run, view real-time metrics, logs, errors, and
              screenshots to observe your org's behavior under load as it happens.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Test Reports</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">After a test completes, generate a report summarizing key results to guide
              optimization before your next run.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">AI Agents</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Monitor live Scale Tests from your AI agent.</td>

          </tr>
        </tbody>
      </table>

## Explore Scale Test

- **[Scale Test’s Limits and Suggested Usage](https://help.salesforce.com/s/articleView?id=xcloud.scale_test_view_limits_and_usage.htm&release=264.0.0&type=5)**  
    Review the technical limitations and recommended usage guidelines for Scale Test.
- **[Trial Runs](https://help.salesforce.com/s/articleView?id=xcloud.scale_test_trial_runs.htm&release=264.0.0&type=5)**  
    Run small baseline tests to validate your JMeter or Playwright scripts and calculate target RPS before booking a full-scale load test.
- **[Load Generation](https://help.salesforce.com/s/articleView?id=xcloud.scale_test_load_generation.htm&release=264.0.0&type=5)**  
    Book a scale test slot, run the full-scale load test, and analyze results to identify performance issues before they affect production.
- **[Use Scale Test Headless Access to Monitor a Live Test](https://help.salesforce.com/s/articleView?id=xcloud.scale_test_headless_monitor.htm&release=264.0.0&type=5)**  
    Monitor a running Scale Test from your terminal, IDE, Slack, or AI agent without opening the Scale Test app.
- **[Scale Test FAQ](https://help.salesforce.com/s/articleView?id=xcloud.scale_test_faq.htm&release=264.0.0&type=5)**  
    Get answers to common questions about using Scale Test.