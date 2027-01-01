---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d226dfca9cc70dcdd9dc09d61eff00a7c82f9cce1dd941a8dc5ea114cc7ef7f
title: How Control Effectiveness Drives Risk Scoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_controls_effective_risks.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_controls_effective_risks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de90924c161e8a37a03eaa2162a90a002537b3c5fbb713f44ef88ca2ab3c1803
description: See how control effectiveness ratings drive residual risk calculations, how control failures automatically increase risk scores, and how risk owners monitor which controls protect their risks.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# How Control Effectiveness Drives Risk Scoring

See how control effectiveness ratings drive residual risk calculations, how control failures automatically increase risk scores, and how risk owners monitor which controls protect their risks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## The Compliance Control Version Risk Record

When you create a Compliance Control Version Risk junction record, you document three critical pieces of information:

- The specific threat or vulnerability the control addresses. A single control can mitigate multiple risks, and a single risk can be mitigated by multiple controls.
- A percentage rating (0-100%) that quantifies how much the control reduces the risk's impact. This rating reflects the control's design effectiveness and operational effectiveness based on test results.
- Controls that pass their tests maintain their effectiveness rating. Controls that fail their tests drop to 0% effectiveness, signaling that the risk is no longer protected.

## Risk Calculation

The Business Rules Engine uses control effectiveness ratings to calculate residual risk scores. The formula is:

`Residual Risk = Inherent Risk × (1 - Control Effectiveness)`

- For a single control mitigating a risk:
    
    If the inherent risk score is 12 (Medium likelihood × High impact) and the control effectiveness is 80%, The residual risk becomes: `12 × (1 - 0.80) = 12 × 0.20 = 2.4 (Low)`.
    
    This calculation shows that the control is providing substantial risk reduction from High to Low. The 20% remaining risk represents the residual exposure even with the control in place.
- For multiple controls mitigating the same risk:
    
    High-impact risks often require multiple preventive, detective, and corrective controls for adequate protection. When two or more controls protect a single risk, the Business Rules Engine applies them sequentially. The formula becomes `Residual Risk = Inherent Risk × (1 - Control A Effectiveness) × (1 - Control B Effectiveness)`
    
    A risk has an inherent score of 20 (High likelihood × Very High impact). Control A (Preventive RBAC Check) is 80% effective and Control B (Detective Access Log Review) is 60% effective. The residual risk is: `20 × (1 - 0.80) × (1 - 0.60) = 20 × 0.20 × 0.40 = 1.6 (Low)`.
    
    This layered defense reduces the risk from Very High to Low, demonstrating the value of multiple controls working together.

## When to Link Controls to Risks

Link controls to risks at control creation time, not after risk evaluation.

 
| Sequence | Task |
| --- | --- |
| 1 | Create the Compliance Risk record and define the inherent risk score. |
| 2 | Define the Compliance Control and Compliance Control Version that will mitigate the risk. |
| 3 | Create the Compliance Control Version Risk junction record and assign the effectiveness rating. |
| 4 | Create the Compliance Test that will validate the control is operating correctly. |
| 5 | Execute the test to establish a baseline pass/fail result. |
| 6 | Verify the Business Rules Engine calculated the residual risk correctly based on the control effectiveness. |

This workflow ensures the control-risk linkage is in place before the first risk evaluation, giving stakeholders accurate residual risk scores from the start.