---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 161edd6b0a89c262b30f8a426914473f0296e934c7b21b8785bc70eb3f994cc9
title: Dashboards
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/reference/dashboard/analytics-api-dashboard-resource-reference.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-resource-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb6d330dbf3eea81d9df1b7f8b8e302193f6c10b167928a603229f6808e35512
products:
  - CRM Analytics
---

# Dashboards

The Dashboards API provides several resources for accessing and refreshing dashboards.

Resources for the Dashboards API are available at `/services/data/<latest API version>/analytics/dashboards`. You can query each resource with an HTTP method (such as GET). Use these resources to integrate dashboard data directly into your applications.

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
      <a href="https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-list-resource.md" title="Returns a list of recently used dashboards or clones a dashboard.">Dashboard List</a>
    </td>
    <td>
      <p>
        GET
      </p>
      <p>
        POST
      </p>
    </td>
    <td>
      <p>
        Returns a list of recently used dashboards.
      </p>
      <p>
        Makes a copy of a dashboard.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <a href="https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-results-resource.md#dashboard-results" title="Can return metadata, data, and status for the specified dashboard. Can also refresh, save, or delete a dashboard.">Dashboard Results</a>
    </td>
    <td>
      <p>
        GET
      </p>
      <p>
        POST
      </p>
      <p>
        PUT
      </p>
      <p>
        PATCH
      </p>
      <p>
        DELETE
      </p>
    </td>
    <td>
      <p>
        Returns the metadata, data, and status for the specified dashboard.
      </p>
      <p>
        Returns details about specified dashboard components.
      </p>
      <p>
        Triggers a dashboard refresh.
      </p>
      <p>
        Saves a dashboard.
      </p>
      <p>
        Deletes a dashboard.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <a href="https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-status-resource.md#dashboard-status" title="Returns the status for the specified dashboard.">Dashboard Status</a>
    </td>
    <td>
      GET
    </td>
    <td>
      Returns the status for the specified dashboard.
    </td>
  </tr>
  <tr>
    <td>
      <a href="https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-describe-resource.md" title="Returns metadata for the specified dashboard, including dashboard components, filters, layout, and the running user.">Dashboard Describe</a>
    </td>
    <td>
      GET
    </td>
    <td>
      Returns metadata for the specified dashboard, including dashboard components, filters, layout, and the running user.
    </td>
  </tr>
  <tr>
    <td>
      <a href="https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-filteroptionsanalysis.md#dashboard-filter-options-analysis" title="Verifies that dashboard filter options are compatible with source report fields. Use this resource to testAvailable in API version 40.0 and later.">Dashboard Filter Options Analysis</a>
    </td>
    <td>
      POST
    </td>
    <td>
      Verifies that dashboard filter options are compatible with report fields. Specify the
      <code>reportId</code>
      of a dashboard’s components’ source report.
    </td>
  </tr>
</tbody>
</table></sfdocstbl>

