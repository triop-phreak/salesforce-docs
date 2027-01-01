---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 510909839bc7de183cb13fe315ef8f3cb1f9108c862a7a85e341b2446c8150de
title: StepIndicator Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_stepindicator_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_stepindicator_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffe33eb7743df9023815ffcb503acebaed63b6a3d39ab561ecd00cd14da0bb8d
description: The StepIndicator is a progress indicator control designed for multi-step flows such as wizards, checkouts, and order confirmations. It renders a horizontal step strip with completed, active, and upcoming visual states, exposing full accessibility semantics via an ARIA progressbar landmark.
products:
  - Consumer Goods
release: "264"
---
# StepIndicator Control

The StepIndicator is a progress indicator control designed for multi-step flows such as wizards, checkouts, and order confirmations. It renders a horizontal step strip with completed, active, and upcoming visual states, exposing full accessibility semantics via an ARIA progressbar landmark.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

StepIndicator is purely representational: it does not handle click events, navigation, or step switching. Navigation actions (such as Previous, Next, Cancel, or Confirm) must be authored as separate controls for example, <ImageButton> in <PageFooter> slots).

    
| Attribute | Description | Value or Pattern | Required? | Validation / Limits |
| --- | --- | --- | --- | --- |
| count | Fixed number of steps (Static Mode). | integer (1–6) | Conditional | Positive integer. Maximum allowed is 6. Values > 6 fail build-time validation (03113078). |
| dataSource | Dynamic collection of step records (Dynamic Mode). | List binding (ProcessContext::...\[\] or ApplicationContext::...\[\]) | Conditional | Maximum 6 steps. Lists longer than 6 items are automatically truncated to the first 6 items at runtime. |

## Supported Bindings

     
| Target | Description | Element Type | Data Type | Required? | Behavior |
| --- | --- | --- | --- | --- | --- |
| CurrentStep | 1-based index representing the active step. | <Binding> | Number / Integer | No | Defaults to 1 if invalid/missing. Steps < CurrentStep display as completed; step == CurrentStep displays as current; steps > CurrentStep display as upcoming. |
| Label | Step label text (Dynamic mode only). | <Binding> | Text | No | Bound to individual list items (e.g., .label). Read by assistive technologies for the active step. |

Sample XML Contract

Static Count Mode (Inside PageFooter)

```
<PageFooter name="OrderReviewFooter">
  <Center>
    <StepIndicator count="3">
      <Bindings>
        <Binding target="CurrentStep"
                 binding="ProcessContext::CurrentStep"
                 bindingMode="ONE_WAY" />
      </Bindings>
    </StepIndicator>
  </Center>
</PageFooter>
```

Dynamic DataSource Mode with Step Labels

```
<PageFooter name="WizardFooter">
  <Center>
    <StepIndicator dataSource="ProcessContext::WizardSteps.Items[]">
      <Bindings>
        <Binding target="Label"
                 binding=".label"
                 bindingMode="ONE_TIME" />
        <Binding target="CurrentStep"
                 binding="ProcessContext::WizardState.currentStep"
                 bindingMode="ONE_WAY" />
      </Bindings>
    </StepIndicator>
  </Center>
</PageFooter>
```