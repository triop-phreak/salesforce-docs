---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e355d1f13ae3b7385eba881506b21447ae98c583f095262df87fd665e2739316
title: Filter Operators
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/reference/filteroperators/analytics-api-filteroperators-reference-resource.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-filteroperators-reference-resource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad3ae033f7d6748c1653e243f595317aa99868c7861d29b2624eddc335de85b0
products:
  - CRM Analytics
---

# Filter Operators

Use the Filter Operators API to get information about which filter operators are available for reports and dashboards. The Filter Operators API is available in API version 40.0 and later.

Resources for the Filter Operators API are available at `/services/data/<latest API version>/analytics/filteroperators`. You can query each resource with an `HTTP` method.

<sfdocstbl><table>
<col>
</col>
<col>
</col>
<col>
</col>
<thead>
  <tr>
    <th>
      Resource
    </th>
    <th>
      Supported HTTP Method
    </th>
    <th>
      Description
    </th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>
      <p>
        <code>/services/data/&lt;span&gt;&lt;latest API version&gt;&lt;/span&gt;/analytics/filteroperators</code>
      </p>
      <p>
        and
      </p>
      <p>
        <code>/services/data/&lt;span&gt;&lt;latest API version&gt;&lt;/span&gt;/analytics/filteroperators?forDashboards=true</code>
      </p>
    </td>
    <td>
      <code>GET</code>
    </td>
    <td>
      Returns a list of filter operators available for report filters. When
      <code>forDashboards</code>
      is
      <code>true</code>
      , returns a list of filter operators available for dashboard filters.
    </td>
  </tr>
</tbody>
</table></sfdocstbl>

-   **[Filter Operator List](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-filteroperators-reference-list.md)**  


    Return a list of filter operators.


