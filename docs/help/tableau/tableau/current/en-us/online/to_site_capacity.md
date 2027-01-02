---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3860d08afd3006db68f11cfcee00d78c4f92e9d6751802b91afa944ac979d587
title: Tableau Cloud Capacity
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/to_site_capacity.md
canonical_url: https://help.tableau.com/current/online/en-us/to_site_capacity.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df805e7f25c27d5a4b2ede6a8feb110de32db254ecea30ee22ff984b4ecdbbcf
description: Understand the capacity allowances for your Tableau Cloud site.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Tableau Cloud Capacity

Tableau Cloud is provisioned with capacity to support your users’ analytic needs. With the introduction of capacity management capabilities in May 2026 (Tableau 2026.1), cloud administrators have greater visibility and control of how these capacities are allocated across the sites in a tenant.

**Notes:**

- The capacity information discussed in this topic applies to sites in your Tableau Cloud Manager (TCM) tenant. The tenant is the top-level administrative layer where cloud administrators manage their organization's Tableau Cloud deployment. The number of sites you can add depends on your license edition. You can add up to 3 sites with a Standard edition, up to 10 sites with an [Enterprise](https://help.tableau.com/current/online/en-us/to_tab_enterprise_features.htm) edition, and up to 200 sites with a [Cloud+](https://help.tableau.com/current/online/en-us/to_tab_cloud_plus_features.htm) or [Tableau+](https://help.tableau.com/current/online/en-us/to_tab_plus_features.htm) edition. However, you might not be able to create the maximum number of sites allowed if there is not sufficient available capacity. For more information, see [Capacity Managed in Tableau Cloud Manager](https://help.tableau.com/current/online/en-us/cloud_manager_capacity.htm).
- Licensing capacity is managed at the tenant level and can be allocated to sites by cloud administrators using site role limits. For more information, see [Manage Site Role Limits](https://help.tableau.com/current/online/en-us/cloud_manager_site_role_limit.htm).

## Capacity summary

The following table summarizes the capacity allowances for your site by feature. You can find more capacity information by the feature areas listed in the table below.

**Important:** Capacity limits specific for sites in TCM are subject to change as we evolve our infrastructure.

#### Additional notes

- **Edition and license:** Several capacities are calculated based on your Tableau Cloud edition and Creator license count, and noted where applicable.
- **Advanced Management add-on:** As of September 16, 2024, Advanced Management is no longer available as an independent add-on option. If your site was previously licensed with the Advanced Management add-on, your site or tenant capacity is equivalent to the capacity Tableau+ or Enterprise edition unless noted otherwise.

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Feature area</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Capacity type</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Capacity allowance</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Configurable in TCM</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">More information</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td rowspan="4" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a name="storage"></a><b>Storage</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">Site storage</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Standard:</b>&nbsp;1 TB per site
                        <p><b>Enterprise, Cloud+, Tableau+:</b>&nbsp;5 TB per site</p></td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity_site.htm#storage" class="xref">Storage</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Advanced Management:</b>&nbsp;Up to 5 TB per site</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/en-us/itm_intro.htm#feature-table" class="xref">About Tableau Advanced Management on Tableau Cloud</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">Individual workbook, published data source, or flow size</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Standard, Enterprise, Cloud+, Tableau+:</b>&nbsp;25 GB per site (suggested limit for optimal performance)
                    </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity_site.htm#storage" class="xref">Storage</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Advanced Management:</b> 25 GB per site (suggested limit for optimal performance)</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/en-us/itm_intro.htm#feature-table" class="xref">About Tableau Advanced Management on Tableau Cloud</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4"><a name="extracts"></a><b>Extracts</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Daily refreshes</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Up to 8 backgrounder hours per Creator license per site</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity_site.htm#extracts" class="xref">Extracts - daily, runtime, and memory usage</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concurrent refreshes</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Standard:</b>&nbsp;Up to 15 jobs* per tenant
                        <p><b>Enterprise:</b> Up to 25 jobs* with 1 additional job for every 10 Creator licenses per tenant</p><p><b>Cloud+, Tableau+:</b> Up to 50 jobs* with 1 additional job for every 5 Creator licenses per tenant</p><p><b>Capacity-based Viewer Blocks:</b> See <a href="#cvc" class="xref">Deployments with capacity-based license model</a></p></td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Yes</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity.htm#extracts" class="xref">Extract concurrency</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Individual refresh runtime</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">120 minutes (2 hours)</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" rowspan="2"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity_site.htm#extracts" class="xref">Extracts - daily, runtime, and memory usage</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Refresh memory usage size</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20 GB</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a name="extract_apis"></a><b>Extract APIs</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Calls</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Standard:</b>&nbsp;120 calls per hour per tenant<p><b>Enterprise:</b> 240 calls with 1 additional call for every 1 Creator license per hour per tenant</p><p><b>Cloud+, Tableau+:</b> 480 calls with 2 additional calls for every 1 Creator license per hour per tenant</p><p><b>Capacity-based Viewer Blocks:</b> See <a href="#cvc" class="xref">Deployments with capacity-based license model</a> </p></td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Yes</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity.htm#extract_apis" class="xref">Extract APIs</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td rowspan="3" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a name="subscriptions"></a><b>Subscriptions</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concurrent subscriptions</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Standard:</b>&nbsp;Up to 20 jobs* per tenant<p><b>Enterprise:</b> Up to 25 jobs* with 1 additional job for every 10 Creator licenses per tenant</p><p><b>Cloud+, Tableau+:</b> Up to 50 jobs* with 1 additional job for every 5 Creator licenses per tenant</p><p><b>Capacity-based Viewer Blocks:</b> See <a href="#cvc" class="xref">Deployments with capacity-based license model</a></p></td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Yes</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity.htm#subscriptions" class="xref">Subscription concurrency</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Individual subscription runtime</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">30 minutes</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" rowspan="2"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity_site.htm#subscriptions" class="xref">Subscriptions - runtime and email size</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Individual email size</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2 MB</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a name="publish_apis"></a><b>Publish APIs</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Calls</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Standard:</b>&nbsp;800 calls per hour per tenant<p><b>Enterprise:</b> 1,200 calls with 1 additional call for every 2 Creator licenses per hour per tenant</p><p><b>Cloud+, Tableau+:</b> 2,400 calls with 1 additional call for every 1 Creator license per hour per tenant</p><p><b>Capacity-based Viewer Blocks:</b> See <a href="#cvc" class="xref">Deployments with capacity-based license model</a></p></td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Yes</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity.htm#publish_apis" class="xref">Publish APIs</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td rowspan="3" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a name="flows"></a><b>Flows</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concurrent flows</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Standard, Enterpise, Cloud+, Tableau+:</b>&nbsp;1 Resource Block per site</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity.htm#flows" class="xref">Flow concurrency</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Additional concurrent flows</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Enterprise, Cloud+, Tableau+:</b>&nbsp;Dependent on purchased resource blocks per tenant</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Yes</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity.htm#flows" class="xref">Flow concurrency</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Flow memory usage size</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">19.5 GB</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity_site.htm#flows" class="xref">Flows - user requests, daily, runtime, and memory usage</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2"><a name="vds_apis"></a><b>VizQL Data Service (VDS) APIs</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">Calls</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Standard, Enterprise, Cloud+, Tableau+:</b> 100 calls per every 1 Creator license per hour per tenant (excludes tenants licensed with UBL)</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Yes</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity.htm#vds_apis" class="xref">VizQL&nbsp;Data Service APIs</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Capacity-based Viewer Blocks:</b> See <a href="#cvc" class="xref">Deployments with capacity-based license model</a></td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity.htm#visualizations" class="xref">Visualizations</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4"><a name="vizualizations"></a><b>Visualizations</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Idle timeout</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">120 minutes (2 hours)</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity_site.htm#visualizations" class="xref">Visualizations - timeout, request rate, memory usage</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">Request rate</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Up to 600 requests per hour per user</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity_site.htm#visualizations" class="xref">Visualizations - timeout, request rate, memory usage</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p><b>Capacity-based Viewer Blocks:</b> See <a href="#cvc" class="xref">Deployments with capacity-based license model</a></p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Yes</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity.htm#visualizations" class="xref">Visualizations</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Query memory usage size</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">40 GB</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity_site.htm#visualizations" class="xref">Visualizations - timeout, request rate, memory usage</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td rowspan="4" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a name="view_acceleration"></a><b>View Acceleration</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Accelerated views</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Minimum 30 accelerated views with an additional 20 views per Creator license per site. Maximum 750 accelerated views per site.
                    </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" rowspan="4"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity_site.htm#view_acceleration" class="xref">Capacity Set at the Site</a>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Daily refreshes</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Up to 12 jobs per day per view (per site)</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Individual accelerated views runtime</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Up to 30 minutes</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Accelerated views memory usage size</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20 GB</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                        </tr>
                    </tbody>
                </table>

\*To ensure optimal performance and fair resource distribution across Tableau Cloud, capacities are managed dynamically based on real-time demand. During peak periods or at Tableau's discretion, requests beyond the allowed limit might be rejected to prioritize system stability.

### Deployments with capacity-based license model

The capacity-based license model, Capacity-based Viewer Blocks, replaces your edition's default capacity for the following capacity types: extracts, extract APIs, publish APIs, and subscriptions.

Under this model, you also get capacity for scheduled Pulse digests and additional visualizations capacity.

**Note:** Capacity for visualizations and VizQL Data Service (VDS) APIs are combined into a single pool in the capacity-based license model.

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Feature area</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Capacity type</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Capacity allowance</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Configurable in TCM</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">More information</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Extracts</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concurrent refreshes</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">For each unit purchased, 15 total jobs per tenant (replaces edition capacity)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Yes</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity.htm#extracts" class="xref">Extract concurrency</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Extract APIs</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Calls</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">For each unit purchased, 1000 total calls per hour per tenant (replaces edition capacity)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Yes</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity.htm#extract_apis" class="xref">Extract APIs</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Publish APIs</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Calls</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">For each unit purchased, 1000 total calls per hour per tenant (replaces edition capacity)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Yes</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity.htm#publish_apis" class="xref">Publish APIs</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a name="cvc_pulse_digests"></a><b>Pulse digests</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Scheduled digests</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">For each unit purchased, up to 1000 requests** per day per tenant</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Yes</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity.htm#pulse_digests" class="xref">Pulse digests</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Subscriptions</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concurrent subscriptions</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">For each unit purchased, 25 total jobs per tenant (replaces edition capacity)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Yes</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity.htm#subscriptions" class="xref">Subscription concurrency</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #dcdcdc;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a name="cvc_visualizations"></a><b>Visualizations</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Request rate</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">For each unit purchased, up to 300 total requests** per hour per tenant</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Yes</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/online/en-us/cloud_manager_capacity.htm#visualizations" class="xref">Visualizations</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr></tbody></table>

\*\*To ensure optimal performance and fair resource distribution across Tableau Cloud, capacities are managed dynamically based on real-time demand. During peak periods or at Tableau's discretion, requests beyond the allowed limit might be rejected to prioritize system stability.

## Other articles in this section