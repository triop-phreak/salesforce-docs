---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1d38a9f44aa12ab6e3a63008df44a419741076d3fb26369848735c2506a5d53
title: Calculation Helper Functions In a Formula
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_calculation_tree_helper_functions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_calculation_tree_helper_functions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7560a07659af4714d406849bdc7babb0f7e203e7a91183e7aea66c32048e6987
description: In general, a formula for calculating a KPI can access only the parameters specified in the formula. However, a formula can access a calculation helper without specifying the helper as an input parameter.
products:
  - Consumer Goods
release: "264"
---
# Calculation Helper Functions In a Formula

In general, a formula for calculating a KPI can access only the parameters specified in the formula. However, a formula can access a calculation helper without specifying the helper as an input parameter.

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

Use these helper functions in formulas for calculated KPIs or editable calculated KPIs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68360e71">Helper Functions</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68360e74">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68360e77">Signatures</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68360e80">Usage</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Helper Functions" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e71 ">calculateFixedCosts</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e74 ">Calculates the fixed (lump sum) tactic costs. The function uses volume as a
            metric for distributing tactic-level fixed costs across products and weeks.</td>

          <td data-label="Signatures" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e77 ">
            <code>calculateFixedCosts(Volume, Volume$Tactic$Total,
                Tactic)</code>
          </td>

          <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e80 ">
            <code>(Volume, Volume$Tactic$Total, Tactic) =&gt; { return
                calcHelper.calculateFixedCosts (Volume, Volume$Tactic$Total, Tactic);
              }</code>
          </td>

        </tr>
        <tr class="">
          <td data-label="Helper Functions" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e71 ">calculateVariableCosts</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e74 ">Calculates the variable costs of a tactic product based on the product price,
            product volume, tactic compensation model, and tactic amount. Variable costs can be
            volume-dependent (compensation model = per case) or volume- and price-dependent
            (compensation model = percentage per case).</td>

          <td data-label="Signatures" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e77 ">
            <code>calculateVariableCosts(Volume, Price,
                Tactic)</code>
          </td>

          <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e80 ">
            <code>(Volume, Price, Tactic) =&gt; { return
                calcHelper.calculateVariableCosts(Volume, Price, Tactic); }</code>
          </td>

        </tr>
        <tr class="">
          <td data-label="Helper Functions" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e71 ">dailyShare</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e74 ">Calculates daily values. It returns the ratio of the inner period to the main
            period as a decimal value for the corresponding promotion and tactic.</td>

          <td data-label="Signatures" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e77 ">
            <code>dailyShare(validFrom, validThru, mainPeriodStart,
                mainPeriodEnd, innerPeriodStart, inner- PeriodEnd)</code>
          </td>

          <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e80 ">
            <code>var dailyShare =
                calcHelper.dailyShare(Period.datefrom, Period.datethru, Promotion.datefrom,
                Promotion.datethru, Tactic.datefrom, Tactic.datethru);</code>
          </td>

        </tr>
        <tr class="">
          <td data-label="Helper Functions" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e71 ">daysUntilStart</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e74 ">Calculates the number of days between the currently calculated period and the
            current date.</td>

          <td data-label="Signatures" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e77 ">
            <code>daysUntilStart(calculationPeriodDateFrom)</code>
          </td>

          <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e80 ">
            <code>var daysTillToday =
                calcHelper.daysUntilStart(Period.datefrom);</code>
          </td>

        </tr>
        <tr class="">
          <td data-label="Helper Functions" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e71 ">periodIndex</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e74 ">Obtains the index of the entire period relevant for the cell being calculated. If
            the calculation is made at the split-week level, the index of the week is
            returned.</td>

          <td data-label="Signatures" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e77 ">
            <code>periodIndex( )</code>
          </td>

          <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e80 ">
            <code>var indexofTheCurrentPeriod =
                calcHelper.periodIndex();</code>
          </td>

        </tr>
        <tr class="">
          <td data-label="Helper Functions" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e71 ">getLevelName</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e74 ">Returns the node level that is defined in the X-axis of the calculation
            configuration. You can use this function to differentiate calculations at different
            levels.</td>

          <td data-label="Signatures" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e77 ">
            <code>getLevelName()</code>
          </td>

          <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e80 ">
            <code>(PlanBaseVolume,PlanBaseVolumeTacticDependent,PlanIncrVolume) =&gt; {return
                calcHelper.getLevelName ()=='measures'? PlanBaseVolume + PlanIncrVolume:
                PlanBaseVolumeTacticDependent + PlanIncrVolume;}</code>
          </td>

        </tr>
        <tr class="">
          <td data-label="Helper Functions" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e71 ">getMeasureName</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e74 ">Returns the name of the KPI that is calculated. The level is as defined in the
            X-axis of the calculation configuration. This measure is used for temporary logging or
            debugging and works best with the logging functionality.</td>

          <td data-label="Signatures" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e77 ">
            <code>getMeasureName()</code>
          </td>

          <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e80 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Helper Functions" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e71 ">getTactics</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e74 ">
            <p>Returns a list of tactics and their calculated values based on the calculated
              tactic-product and week. This function is useful in aggregating tactic-dependent KPIs
              to a tactic-independent KPI. </p>
            <p>The result of this method depends on these
              conditions:</p>
            <ul>
              <li>The calculated product must be included in the tactic.</li>
              <li>The tactic must be valid for at least one day in the calculated week.</li>
            </ul>
          </td>

          <td data-label="Signatures" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e77 ">
            <code>getTactics(kpiNames)</code>
          </td>

          <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e80 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Helper Functions" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e71 ">getTieredRate</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e74 ">Returns the tiered tactic rate.</td>

          <td data-label="Signatures" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e77 ">
            <code>getTieredRate(tierDefinition,
              amount)</code>
          </td>

          <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e80 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>(volumeKPI, otherKPI, Tactic) =&gt; {
return calcHelper.getTieredRate(Tactic.tierdefinition, volumeKPI) * otherKPI; 
} </code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Helper Functions" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e71 ">isStartPeriod</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e74 ">Returns a flag if the calculated period is the start period of a specific tactic
            or promotion. You can use this method with other dates.</td>

          <td data-label="Signatures" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e77 ">
            <code>isStartPeriod(periodFrom, dateFrom)</code>
          </td>

          <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e80 ">
            <code>var isStartPeriod =
                calcHelper.isStartPeriod(Period.datefrom, Tactic.datefrom);</code>
          </td>

        </tr>
        <tr class="">
          <td data-label="Helper Functions" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e71 ">isEndPeriod</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e74 ">Returns a flag if the calculated period is the end period of the given tactic or
            promotion. You can use this method with other dates.</td>

          <td data-label="Signatures" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e77 ">
            <code>isEndPeriod(periodThru, dateThru)</code>
          </td>

          <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e80 ">
            <code>var isEndPeriod =
                calcHelper.isEndPeriod(Period.datethru, Tactic.datethru);</code>
          </td>

        </tr>
        <tr class="">
          <td data-label="Helper Functions" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e71 ">round</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e74 ">Returns the specified number rounded to the given precision. If the digit after
            the decimal is 5 or greater, the value is rounded up.</td>

          <td data-label="Signatures" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e77 ">—</td>

          <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e80 ">
            <code>var roundedNumber = calcHelper.round(integer,
                precision);</code>
          </td>

        </tr>
        <tr class="">
          <td data-label="Helper Functions" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e71 ">weekShare</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e74 ">Calculates weekly shares for promotions and account plans. For a promotion, it
            calculates the weekly share for product level of tactic or promotion. For an account
            plan, it calculates the weekly share for each period defined as a global minimum date
            from and maximum date through.</td>

          <td data-label="Signatures" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e77 ">
            <code>weekShare(weekFrom, weekThru, dateFrom,
                dateThru)</code>
          </td>

          <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e80 ">
            <code>var weekShare = calcHelper.weekShare(Period.datefrom,
                Period.datethru, Tact- ic.datefrom, Tactic.datethru);</code>
          </td>

        </tr>
        <tr class="">
          <td data-label="Helper Functions" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e71 ">getValueByKey</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e74 ">
            <p>Returns the value associated with the key in the object. If the key exists as an
              own property of the object, the function returns its value. If the key doesn’t exist
              as an own property, the function returns undefined.</p>
            <p style="margin-bottom:0;">The first parameter that you
              pass must be of type object and the second parameter must be of type
              string.</p>
          </td>

          <td data-label="Signatures" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e77 ">
            <code>getValueByKey(object, key)</code>
          </td>

          <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e80 ">
            <code>(Tactic) =&gt; {if
                (calcHelper.getValueByKey(Tactic.definition, "foo") === "bar") { return 1; } return
                0;}</code>
          </td>

        </tr>
        <tr class="">
          <td data-label="Helper Functions" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e71 ">getValueByIndex</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e74 ">
            <p>Returns the value at the specified index from the array. If the index is within
              the array's bounds, the corresponding value is returned. If the index is less than 0
              or greater than or equal to the array's length, the function returns undefined.</p>
            <p style="margin-bottom:0;">The
              first parameter that you pass must be of type array and the second parameter must be
              of type integer.</p>
          </td>

          <td data-label="Signatures" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e77 ">
            <code>getValueByIndex(array, index)</code>
          </td>

          <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e80 ">
            <code>(Tactic) =&gt; {if
                (calcHelper.getValueByIndex(Tactic.tierdefinition.foo, 0) == "bar") { return 2; }
                return 0;}</code>
          </td>

        </tr>
        <tr class="">
          <td data-label="Helper Functions" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e71 ">getCalculationPeriodIndex</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e74 ">Calculates a numerical index for a given period within a broader reference
            timeframe.</td>

          <td data-label="Signatures" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e77 "><code>getCalculationPeriodIndex(periodFrom, periodThru, referenceDateFrom,
                referenceDateThru)</code></td>

          <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d68360e80 "><code>const index = calcHelper.getCalculationPeriodIndex(Period.datefrom,
                Period.datethru, Promotion.deliverydatefrom, Promotion.deliverydatethru) + 1 -
                startIndex;</code></td>

        </tr>
      </tbody>
    </table>