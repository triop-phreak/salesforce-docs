---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46853acad8cb91103970492e206313d7d27b71c152b3b89e41ccbea4b69f8375
title: Determination of Previous-Year Values for Custom Calendars
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_determining_prior_year_values_for_custom_calendars.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_determining_prior_year_values_for_custom_calendars.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 196e1e8b6e3ca1e78115c6a6e1bbe80179c3155f30a307391b55f324672c7df6
description: Understand how the system determines previous-year values based on the year offset when reading data for custom calendars.
products:
  - Consumer Goods
release: "264"
---
# Determination of Previous-Year Values for Custom Calendars

Understand how the system determines previous-year values based on the year offset when reading data for custom calendars.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

The relevant tables are:

- Promotion Measure Result JSON and Account Measure Result JSON (writeback tables)
- Weekly Measure Real and Weekly Measure Int

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Week offsets aren’t applicable to custom calendars.

- **[Determination of Previous-Year Values from Writeback Tables](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_reading_data_from_promotion_and_account_writeback_tables.htm&release=264.0.0&type=5)**  
    Understand how weekly data for custom calendars is read from the Promotion Measure JSON or Account Measure Result JSON table.
- **[Determination of Previous-Year Values from Weekly Measure Tables](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_reading_data_from_weekly_measure_tables.htm&release=264.0.0&type=5)**  
    Understand how weekly data for custom calendars is read from the Weekly Measure tables.