---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b78a5cf6b4a8ac562231f8fd314d9e071fbb292a10887bc0129b40e2a9fb1c7b
title: Configure a Real-Time Calculated Affinity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_calculated_affinities_rt_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_calculated_affinities_rt_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4593de6d68a98a538ba02bbc1f264c92f373bad562632c2e5a05d9e91944719b
description: Define calculated affinity within specific boundaries. These boundaries include the selected data space, objects, and fields that you want to calculate affinity against, and within a defined engagement timeframe. You also specify the strength of an engagement signal, and the relative impact the signal has when calculating the affinity.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure a Real-Time Calculated Affinity

Define calculated affinity within specific boundaries. These boundaries include the selected data space, objects, and fields that you want to calculate affinity against, and within a defined engagement timeframe. You also specify the strength of an engagement signal, and the relative impact the signal has when calculating the affinity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22334e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22334e38 ">To configure a real-time calculated affinity:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22334e38 ">Calculated Affinities, Data Graph Definitions, Engagement Signals</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, search for and select **Calculated Affinity**.
2. Click **New**.
3. Define calculated infinity properties.
    1. Select the data space that you want to use as a calculated affinity source.
    2. Specify a lookback window that you want to use for this affinity calculation.
        
        The lookback window defines the engagement time period considered for calculating affinity.
    3. Specify an affinity name and an optional description.
        
        The API name is auto-generated.
4. (Optional) Activate affinity decay to enable affinity scores to degrade over time.
    
    The decay value is calculated periodically in a batch process, according to the schedule for refreshing calculated insights. When enabled, affinity decay considers how recently and how often engagement occurred within the set lookback window. The decay calculation uses an exponential decay model, where the affinity value drops to 1% of its starting value over the specified lookback window in days.
5. Click **Next**.
6. Select a real-time profile data graph to define what DMOs and engagement signals are available for use with the calculated affinity.
    
    You can select from only profile data graphs that use the individual or unified individual DMO as the primary object and reside in the selected data space.
7. Select an object that you want to use to calculate an affinity score against.
    
    You can select from only DMOs related to at least 1 engagement object in the selected profile data graph.
8. Select a field that you want to use to calculate an affinity score against. To select a field, move it from the Available Fields list to the Selected Fields list.
    
    You can select from only mapped, text-based fields. For example, if using the Goods Product DMO, you can select from attributes like brand, style, or category for calculating affinity. Upon save, a calculated insight is created for the field you selected.
9. Click **Next**.
10. Select at least 1 engagement signal to start affinity calculations. You can add up to 10 engagement signals to the calculated affinity.
    
    You can select from only engagement signals associated with engagement DMOs on the selected profile data graph that are related to the affinity object, and have a configured item identifier. For more information, see [Engagement Signals](https://help.salesforce.com/s/articleView?id=mktg.persnl_engagement_signals.htm&language=en_US).
11. Specify a strength for the engagement signal.
    
    Strength indicates the level of significance to assign a signal when calculating affinity. You can choose a strength of high, medium, or low.
12. Specify the desired strength and impact of the engagement signal.
    
    Impact indicates whether the signal provides a positive or negative effect to the calculation.
13. Save your work.
    
    Calculated Insights generated when you create a real-time calculated affinity are automatically added to the selected profile data graph.

#### See Also

- [Using Calculated Affinities](https://help.salesforce.com/s/articleView?id=mktg.persnl_calculated_affinities_using.htm&release=264.0.0&type=5 "Calculated affinities (CAs) measure characteristics that indicate a natural interest in or liking of an object. You can create real-time calculated affinities, and use them with personalization decision targeting rules, segments, and recommendation filters, to generate highly-focused personalized content based on customer preferences.")
- [Engagement Signals](https://help.salesforce.com/s/articleView?id=mktg.persnl_engagement_signals.htm&release=264.0.0&type=5 "An engagement signal is a set of data that provides information about an engagement action performed by an individual. Examples of engagement signals include purchases, web clicks, opening or responding to an email response, or downloading a PDF.")
- [Calculated Affinities](https://help.salesforce.com/s/articleView?id=mktg.persnl_calculated_affinities.htm&release=264.0.0&type=5 "Calculated affinities enable you to gauge an individual’s interest in objects and their selected attributes. The output of a calculated affinity provides a numerical score to indicate preference. Personalization uses this value in segmentation, decision targeting, recommendation filtering, and when grounding Salesforce AI Agents to improve decision-making, enhance personalized output, and build trust.")