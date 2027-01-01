---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d42e17f0ce787ed8a6ebc69a38c43f0005998619852608cc4199061ba16bd67
title: Considerations for Agentforce for Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_considerations_for_agentforce_for_public_sector_solutions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_considerations_for_agentforce_for_public_sector_solutions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ecb2ea67747dba85a178e6bc3cb1e398f076be436baf89f42b4ec870f09475fb
description: Before creating an agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Public Sector
release: "264"
---
# Considerations for Agentforce for Public Sector

Before creating an agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Language and Locale Support

Agentforce for Public Sector supports these languages and locales.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><strong class="uicontrol">Language</strong></p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><strong class="uicontrol">Locale</strong></p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><strong class="uicontrol">Code</strong></p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" rowspan="3" style="vertical-align:top;">
              <p style="margin-bottom:0;">English</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">English (Australia)</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><code>en_AU</code></p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">English (United Kingdom)</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><code>en_GB</code></p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">English (United States)</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><code>en_US</code></p>
            </td>
          </tr>
        </tbody>
      </table>

## Large Language Model Support

To learn about the large language model that the Agentforce platform supports for reasoning engine calls with Agentforce Employee agents, see [Considerations for Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&type=5&language=en_US). The prebuilt agent actions included in Public Sector make calls to the Azure OpenAI GPT-4 Turbo model.

## Einstein Trust Layer Service Support

Agentforce for Public Sector supports the Trust Layer services supported by the [Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&language=en_US&type=5) type.