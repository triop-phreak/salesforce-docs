---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbda31a484e5dff875296ae3173a1718952b8fc747f7eb483928e18d46b3ec83
title: Monitor Org Health and Usage in Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_org_health_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_org_health_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 607f390cbea5ec16a7bac29f53f1726bb10b7456ead75b1d3023c2322bc7918b
description: Org Health and Usage in Setup provides insight into the health of your org and opportunities to improve it. The dashboard ranks metrics for security, performance, trust, usage, and more based on severity, so the metrics that need your attention appear first.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Monitor Org Health and Usage in Setup

Org Health and Usage in Setup provides insight into the health of your org and opportunities to improve it. The dashboard ranks metrics for security, performance, trust, usage, and more based on severity, so the metrics that need your attention appear first.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

## Review Org Health and Usage Metrics

A Heads Up banner at the top of the page summarizes how many metrics need attention and which to prioritize. You can make a metric easy to find by marking it Favorite, or keep it out of sight by marking it Hidden. Salesforce maintains your Favorite and Hidden metrics as user preferences.

![Org Health and Usage dashboard in Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/org_health_usage_setup.png)

## Take Action from a Health and Usage Card

Color-coded cards represent health or usage metrics or a set of metrics related to a specific area of a Salesforce product. The cards requiring action appear first. Click **Go to Page** to go to the corresponding Setup page for that metric, where you can act on it.

## Status Levels for Health and Usage Cards

To encourage you to quickly resolve key issues with the greatest impact, cards representing metrics with a higher-urgency status appear first. Salesforce determines the status level for cards that contain multiple metrics by the highest-severity metric, and orders the cards on the page according to that status.

Health and usage cards use these statuses, listed from highest to lowest urgency.

  
| Label | Color | Meaning |
| --- | --- | --- |
| Action Recommended | Red | Act on this metric now. It's affecting the health of your org. |
| Monitor Closely | Orange | Watch this metric. If the trend continues, conditions can worsen. |
| Consider | Blue | Review this metric when you have time. Other statuses take priority. |
| Healthy | Green | This metric is in a good state. No action needed. |
| Pending | Gray | The card isn’t ready to interpret. The related feature isn’t available, processing isn’t complete, or there isn’t enough data yet to conclude. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note

The Org Health and Usage page is available to all Salesforce admins and users who have both Customize Application and Modify All Data permissions. If you've turned on Setup with Agentforce, the cards that show the metrics include an Ask Agentforce chat option. Ask Agentforce chat gives you the power to explore your metrics with an agent. For more information, see [Org Health and Usage in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_org_health_usage.htm&release=264.0.0&type=5 "Use Agentforce to get information about your org’s health and usage metrics and explore your metrics with an agent. Org Health and Usage on the Setup page shows metrics for security, performance, trust, usage, and more. Click “Ask Agentforce” to get more details about individual metric health and how to improve it.").

## Available Health and Usage Signals

These metrics are available as cards on the Org Health and Usage page. Salesforce shows only the cards that you have access to and that are applicable to your org. If a card is missing from your Org Health and Usage page, check that it’s available and that you have permission to view it.

## Security Score

The Security Score card surfaces the Security Health Check score found on the Security Health Check Setup page. It represents how well your org meets security standards. Click **Go to Page** on the metric to navigate to the to Security Health Check Setup page. There you can review the security settings for Security Health Check.

Security Score metrics, as outlined in [How Is The Health Check Score Calculated](https://help.salesforce.com/s/articleView?id=xcloud.security_health_check_score.htm&language=en_US) use these thresholds:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d163171e222">Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d163171e225">Threshold</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d163171e222 ">Action Recommended</td>

            <td data-label="Threshold" class="slds-cell-wrap" style="vertical-align:top;" headers="d163171e225 ">Very Poor. Under 55%</td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d163171e222 ">Monitor Closely</td>

            <td data-label="Threshold" class="slds-cell-wrap" style="vertical-align:top;" headers="d163171e225 ">Poor. Under 70%</td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d163171e222 ">Consider</td>

            <td data-label="Threshold" class="slds-cell-wrap" style="vertical-align:top;" headers="d163171e225 ">Good. Under 80%</td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d163171e222 ">Healthy</td>

            <td data-label="Threshold" class="slds-cell-wrap" style="vertical-align:top;" headers="d163171e225 ">
              <p>Very Good. 80% or higher</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Excellent. 90% or higher</p>
            </td>

          </tr>
        </tbody>
      </table>

## Login Errors

The Login Errors card provides a breakdown of your org’s most recent login failures and login errors. For more information about login history, see [Monitor Login History.](https://help.salesforce.com/s/articleView?id=xcloud.users_login_history.htm&language=en_US) Click **Go to Page** to navigate to the Login History Setup page. There you can review login errors based on your most recent login history.

Login Error metrics use these thresholds:

 
| Label | Threshold |
| --- | --- |
| Action Recommended | A high error rate, defined by the percentage of login failures out of all logins. This percentage is 0.01% and higher. |
| Consider | A low error rate, defined by the percentage of login failures out of all logins. This percentage is under 0.01%. |
| Healthy | No recent login errors. |

## Guest User Exposure

The Guest User Exposure card shows data that’s exposed to unauthenticated guest users across your sites, including fields that potentially contain personally identifying information and object and record counts. Click **Go to Page** to navigate to the Guest User Sharing Rule Access Report. There you can review object and record exposure and make sure that you aren’t exposing sensitive information. For more information about guest user access, see [Review Guest User Object, Record, and Field Access for Sites](https://help.salesforce.com/s/articleView?id=platform.networks_guest_user_access_verification.htm&language=en_US).

Potentially Sensitive Fields metrics use these thresholds:

 
| Label | Threshold |
| --- | --- |
| Action Recommended | Your org exposes one or more potentially sensitive fields to guest users. |
| Healthy | Your org doesn’t expose potentially sensitive fields to guest users. |

Objects metrics use these thresholds:

 
| Label | Threshold |
| --- | --- |
| Monitor Closely | Your org exposes one or more objects to guest users. |
| Healthy | Your org doesn’t expose any objects to guest users. |

Records metrics use these thresholds:

 
| Label | Threshold |
| --- | --- |
| Monitor Closely | Your org exposes one or more records to guest users. |
| Healthy | Your org doesn't expose any records to guest users. |

## User Access

The User Access card shows underutilized permission sets and roles, including unassigned permission sets that aren’t assigned to users or included in any permission set groups, permission sets with low user assignment, and unassigned roles. Consolidating and removing underutilized permission sets and roles can help reduce security risks and improve overall performance. Click **Go to Page** to review and update [permission sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&language=en_US) and [roles](https://help.salesforce.com/s/articleView?id=000384747&type=1&language=en_US).

Unassigned Permission Sets metrics use these thresholds:

 
| Label | Threshold |
| --- | --- |
| Monitor Closely | One or more permission sets is unassigned. |
| Healthy | No unassigned permission sets. |

Permission Sets with Low User Assignment metrics use these thresholds:

 
| Label | Threshold |
| --- | --- |
| Monitor Closely | One or more permission sets has low user assignment. |
| Healthy | No permission sets have low user assignment. |

Unassigned Roles metrics use these thresholds:

 
| Label | Threshold |
| --- | --- |
| Monitor Closely | One or more roles is unassigned. |
| Healthy | No unassigned roles. |

## Apex

The Apex card monitors the use of Apex limits and the health of your Apex classes, focusing on your org’s namespace. Click **Go to Page** to review your running asynchronous jobs from the Apex Jobs page and your classes from the Apex Classes page. See [Monitor the Apex Job Queue](https://help.salesforce.com/s/articleView?id=platform.code_apex_job.htm&type=5&language=en_US) and [Manage Apex Classes](https://help.salesforce.com/s/articleView?id=platform.code_manage_packages.htm&type=5&language=en_US).

Consumption of Key Apex Limits

Apex limits include the rolling 24-hour asynchronous job limit and the scheduled jobs limit. If you exceed these limits, new jobs are rejected. For limit calculation details, see [Salesforce Platform Apex Limits](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm#in_topic_non_transactional_gov_limits_section). To learn how to abort an asynchronous job, see this [knowledge article](https://help.salesforce.com/s/articleView?id=000385103&type=1&language=en_US). To prevent execution failures if your org reaches or exceeds the asynchronous job limit, consider enabling [elastic limits (beta)](https://developer.salesforce.com/docs/atlas.en-us.262.0.apexcode.meta/apexcode/apex_limits_elastic_limits.htm). Review your [asynchronous approach](https://architect.salesforce.com/docs/architect/fundamentals/guide/async-fundamentals.html#asynchronous-apex) to make sure that you utilize the most efficient process for your use case.

Invalid Apex Classes

Salesforce marks Apex classes invalid ([`IsValid = false`](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apexclass.htm)) whenever underlying dependencies, such as referenced objects or fields, change. Classes remain invalid until they’re recompiled successfully. Apex classes that fail to compile cause any dependent requests to fail. [Routinely monitor compilation results](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/intro_rest_resources_recompile_invalid_apex.htm) so that you can detect invalid classes and respond to compilation issues. To learn more about recompiling Apex classes, see this [knowledge article](https://help.salesforce.com/s/articleView?id=000388111&type=1&language=en_US).

Outdated Apex Classes

These classes use Apex API versions earlier than nine releases behind the latest version. More recent Apex API versions provide improved performance, security, and compatibility. See [Apex Versioned Behavior Changes](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/versioned_behavior_changes.htm) and [Setting the Salesforce API Version for Classes and Triggers](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_version_settings_api.htm) in the _Apex Developer Guide_.

Async Apex metrics use these thresholds:

 
| Label | Threshold |
| --- | --- |
| Action Recommended | Consumption is greater than or equal to 80%. |
| Monitor Closely | Consumption is greater than or equal to 60%. |
| Consider | Consumption is greater than or equal to 40%. |
| Healthy | Consumption is lower than 40%. |

Scheduled Jobs metrics use these thresholds:

 
| Label | Threshold |
| --- | --- |
| Action Recommended | Consumption is greater than or equal to 95%. |
| Monitor Closely | Consumption is greater than or equal to 85%. |
| Consider | Consumption is greater than or equal to 70%. |
| Healthy | Consumption is lower than 70%. |

Invalid Apex Classes metrics use these thresholds:

 
| Label | Threshold |
| --- | --- |
| Consider | 1 or more invalid classes |
| Healthy | No invalid classes |

Outdated Apex Classes metrics use these thresholds:

 
| Label | Threshold |
| --- | --- |
| Consider | 1 or more outdated classes |
| Healthy | No outdated classes |

## Storage

The Storage card monitors consumption and shows how much data and file storage remain. Click **Go to Page** to navigate to the [Storage](https://help.salesforce.com/s/articleView?id=000386943&type=1&language=en_US) page in Setup. There you can review your remaining storage capacity, see what is consuming it, and act if necessary.

Data Storage metrics use these thresholds:

 
| Label | Threshold |
| --- | --- |
| Action Recommended | Storage is greater than or equal to 95%. |
| Monitor Closely | Storage is greater than or equal to 85%. |
| Consider | Storage is greater than or equal to 70%. |
| Healthy | Storage is less than 70%. |

File Storage metrics use these thresholds:

 
| Label | Threshold |
| --- | --- |
| Action Recommended | Storage is greater than or equal to 95%. |
| Monitor Closely | Storage greater than or equal to 85%. |
| Consider | Storage greater than or equal to 70%. |
| Healthy | Storage is less than 70%. |

## Release Updates

The Release Updates card shows pending release updates and lists them in order of urgency. Click **Go to Page** to navigate to [Release Updates](https://help.salesforce.com/s/articleView?id=release-notes.rn_ru.htm&release=264&language=en_US). There you can review and apply updates to your org before they’re enforced.

Release Update metrics use these thresholds:

 
| Label | Threshold |
| --- | --- |
| Action Recommended | Some release updates are overdue. |
| Monitor Closely | Some release updates are due soon. |
| Consider | Some release updates need action. |
| Healthy | No release updates affect your org. |

## Performance Errors

The Performance Errors card shows recent and common performance errors. Click **Go to Page** to navigate to the [Scale Center Performance Errors Report](https://help.salesforce.com/s/articleView?id=xcloud.scale_center_analyze_performance_reports.htm&type=5&language=en_US). There you can review org performance metrics, trends, and a performance analysis report.

Individual Top Performance Error metrics use these thresholds:

 
| Label | Threshold |
| --- | --- |
| Action Recommended | High error rate. 500 errors or more |
| Consider | Low error rate. Fewer than 500 errors |
| Healthy | No performance errors |

Sum of 2 Top Performance Errors metrics use these thresholds:

 
| Label | Threshold |
| --- | --- |
| Action Recommended | High error rate. 1,000 errors or more |
| Consider | Low error rate. Fewer than 1,000 errors |
| Healthy | No performance errors |

## Lightning Experience Performance

This card shows insights on Lightning Experience performance based on [Salesforce Experienced Page Time (EPT)](https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_ept.htm&type=5&language=en_US), comparing week-over-week trends. Click **Go to Page** to navigate to the previous week’s [Lighting Experience Performance Insights report](https://help.salesforce.com/s/articleView?id=xcloud.lex_insights_overview.htm&type=5&language=en_US) in Scale Center. There you can review key insights and performance trends.

Lighting Experience Performance metrics use these thresholds:

 
| Label | Threshold |
| --- | --- |
| Action Recommended | Major degradation in performance (measured as increase in EPT) compared to the previous week |
| Monitor Closely | Minor degradation in performance (measured as increase in EPT) compared to the previous week |
| Consider | No significant change in performance compared to the previous week |
| Healthy | Improvement in performance (measured as decrease in EPT) compared to the previous week |
| Pending | Not enough data to compare performance between weeks |

## Most Used Licenses

The Most Used Licenses card tracks the consumption of licenses and shows which licenses are closest to their maximum allowable amount. Click **Go to Page** to navigate to the Company Information page. There you can review a full breakdown of license consumption for your org.

Most Used Licenses metrics use these thresholds:

 
| Label | Threshold |
| --- | --- |
| Action Recommended | 95% or more of license allowance is used |
| Monitor Closely | 85% or more of license allowance is used |
| Consider | 70% or more of license allowance is used |
| Healthy | Fewer than 70% of license allowance is used |

## Trust Advisements

This card shows recent trust recommendations from [Advisements](https://help.salesforce.com/s/articleView?id=release-notes.rn_advisements_parent.htm&release=264&type=5&language=en_US). Click **Go to Page** to navigate to the Advisements page. There you can review trust recommendations.

Trust Advisements metrics use this threshold:

 
| Label | Threshold |
| --- | --- |
| Consider | Open trust advisements are available |

## Caching

Some health metrics are particularly complex to calculate. We analyze these metrics asynchronously and serve them from the cache. Metrics served from the cache use the “As of date, time” subtitle. If an analysis isn’t available at the time of loading, the metric displays, “Analysis in progress,” which indicates that the metric is pending.