---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d03f26717cec87f35588b7a09393bbbaf60d32e5fa29dd0228e959203de6bbe
title: Considerations for Using the Enhanced User Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_what_appears_on_maps_enhanced_framework_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_what_appears_on_maps_enhanced_framework_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a753697f3bde752c75d531a840fe1323ed812683a43e184fdc8bab675c0c08fa
description: Know what to expect from the enhanced Salesforce Maps framework. It delivers dramatic performance improvements when your reps plot high-volume data including ArcGIS Online layers and complex shape layers, and it gives your reps access to modernized list views.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Considerations for Using the Enhanced User Experience

Know what to expect from the enhanced Salesforce Maps framework. It delivers dramatic performance improvements when your reps plot high-volume data including ArcGIS Online layers and complex shape layers, and it gives your reps access to modernized list views.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

Identify what’s different or not available compared with the legacy Salesforce Maps framework.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:18.76172607879925%">
        <col style="width:81.23827392120076%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12809e61">Impacted Feature Area</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12809e64">Differences and Availability</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Impacted Feature Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e61 ">The map</td>

          <td data-label="Differences and Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e64 ">
            <ul>
              <li>The map doesn’t support data layers that include custom or self-hosted data
                sources from imported files.</li>

              <li>For overlapping markers, the webbed effect isn’t available. Instead, overlapping
                markers appear in a cluster.</li>

              <li>For non-English locales, some content appears in English.</li>

              <li>To load the map, the enhanced framework requires browsers with WebGL2
                enabled.</li>

              <li>The map and marker popups don’t include street views.</li>

              <li>Hovering over markers doesn’t show details from the Title field.</li>

              <li>Salesforce Maps doesn’t support CORS, COEP, or COOP—if enabled, map features may
                not load or work correctly.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Impacted Feature Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e61 ">Marker layers</td>

          <td data-label="Differences and Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e64 ">
            <ul>
              <li>For labeled and numbed pins, only their markers are clickable.</li>

              <li>To prevent cluttered pin labels at certain zoomed levels, marker layers show
                only pin labels that don’t overlap.</li>

              <li>Heatmap visualizations appear slightly different.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Impacted Feature Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e61 ">Layers</td>

          <td data-label="Differences and Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e64 ">
            <ul>
              <li>For shape layers that include individual boundaries, pin labels appear
                center-justified, regardless of justification settings. But for shape layers that
                include merged boundaries, pin labels appear based on the justification
                settings.</li>

              <li>Territory layers aren’t available.</li>

              <li>Polyline layers aren’t yet available.</li>

              <li>To show just the markers inside a shape, select the options <strong class="uicontrol">Shape is
                  visible</strong> and <strong class="uicontrol">Only show markers inside
                  shape</strong>.</li>

              <li>Legend rows for layers don’t sort in descending order.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Impacted Feature Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e61 ">Clusters</td>

          <td data-label="Differences and Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e64 ">Rendering clusters in the enhanced Salesforce Maps framework use different scattering breakpoints than in the standard framework.</td>

        </tr>
        <tr class="">
          <td data-label="Impacted Feature Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e61 ">Folder permissions</td>

          <td data-label="Differences and Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e64 ">
            <p>Salesforce Maps determines folder access when copying data to other users’ folders.</p>
            <ul>
              <li>With Folder Permissions disabled, users get create and modify rights</li>

              <li>With Folder Permissions enabled, users get create and modify rights only if the
                role hierarchy is active, and the user who initiates the Copy To function includes
                subordinate users. In addition, getting create and modify rights requires that the
                users’ whose folders you copy data to are included in the list of subordinate
                users.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Impacted Feature Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e61 ">Toolbar</td>

          <td data-label="Differences and Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e64 ">
            <ul>
              <li>Esri basemaps replace all Google basemaps on desktops but not on the Salesforce
                mobile app.</li>

              <li>Esri base maps include the addition of the Esri Hybrid basemap.</li>

              <li>When your reps draw polygons, lines can’t intersect. Drawn polygons from the
                original framework appear read-only.</li>

              <li>The undo action isn’t available for polygon drawing tools.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Impacted Feature Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e61 ">Proximity-based URL parameters</td>

          <td data-label="Differences and Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e64 ">
            <ul>
              <li>If the URL includes <samp class="filepath">proximityRadius</samp> or
                <samp class="filepath">proximityUnit</samp>, you can omit the
                <samp class="filepath">proximityOn=true</samp> parameter.
              </li>

              <li>If the URL includes either <samp class="filepath">proximityRadius</samp> or
                <samp class="filepath">proximityUnit</samp> and not both, values come
                from the settings for whichever user clicks the URL.
              </li>

              <li>If the URL specifies <samp class="filepath">proximityAffectMarkerVisiblity</samp>, but
                not <samp class="filepath">proximityRadius</samp> or
                <samp class="filepath">proximityUnit</samp>, values come from the
                settings for whichever user clicks the URL.
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Impacted Feature Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e61 ">POI results</td>

          <td data-label="Differences and Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e64 "><a name="salesforce_maps_setup_what_appears_on_maps_enhanced_framework_considerations__ul_xyk_y3l_fdc"><!-- --></a>
            <ul id="salesforce_maps_setup_what_appears_on_maps_enhanced_framework_considerations__ul_xyk_y3l_fdc">
              <li>The enhanced framework includes data from different vendors, which means that
                search results can vary when compared with the legacy framework.</li>

              <li>Marker popups don’t include ratings.</li>

              <li>Some search terms aren’t available.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/images/icon_important.png)

Important

Cross-origin security settings (CORS, COEP, COOP): Not supported with Salesforce Maps. If enabled, maps may not load correctly (for example, missing markers or failed map actions). Disable these settings before further troubleshooting.

Permission sets for Salesforce Maps include added metadata. If you cloned and customized any Salesforce Maps permission sets, account for these additions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:18.76172607879925%">
        <col style="width:81.23827392120076%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12809e301">Metadata Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12809e304">Added Metadata</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Metadata Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e301 ">Classes</td>

          <td data-label="Added Metadata" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e304 ">
            <ul>
              <li><samp class="filepath">ma-app/main/default/classes/maps/ContentRest.cls</samp></li>

              <li><samp class="filepath">ma-app/main/default/classes/maps/MapsLabs.cls</samp></li>

              <li><samp class="filepath">ma-app/main/default/classes/maps/MapsLabsTest.cls</samp></li>

              <li><samp class="filepath">ma-app/main/default/classes/maps/MapsLegacyCheck.cls</samp></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metadata Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e301 ">Components</td>

          <td data-label="Added Metadata" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e304 ">
            <ul>
              <li><samp class="filepath">ma-app/main/default/components/maps/Maps.component</samp></li>

              <li><samp class="filepath">ma-app/main/default/components/maps/MapsMobile.component</samp></li>

              <li><samp class="filepath">ma-app/main/default/components/maps/MapsV2.component</samp></li>

              <li><samp class="filepath">ma-app/main/default/components/maps/Oops.component</samp></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metadata Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e301 ">Pages</td>

          <td data-label="Added Metadata" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e304 "><samp class="filepath">ma-app/main/default/pages/maps/MapsLabs.page</samp></td>

        </tr>
        <tr class="">
          <td data-label="Metadata Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e301 ">Remote sites</td>

          <td data-label="Added Metadata" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e304 ">
            <ul>
              <li><samp class="filepath">https://lookup.search.hereapi.com</samp></li>

              <li><samp class="filepath">https://autosuggest.search.hereapi.com</samp></li>

              <li><samp class="filepath">https://revgeocode.search.hereapi.com</samp></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Metadata Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e301 ">Static resources</td>

          <td data-label="Added Metadata" class="slds-cell-wrap" style="vertical-align:top;" headers="d12809e304 ">
            <ul>
              <li><samp class="filepath">ma-app/main/default/staticresources/Maps3rdPartyPlugins/jquery/jquery-3.7.0.min.js</samp></li>

              <li><samp class="filepath">ma-app/main/default/staticresources/MapsFonts/mapsHeaderIcons.css</samp></li>

              <li><samp class="filepath">ma-app/main/default/staticresources/MapsLabs/README.md</samp></li>

              <li><samp class="filepath">ma-app/main/default/staticresources/MapsStyles/images/MapView/esri_navigation.png</samp></li>

              <li><samp class="filepath">ma-app/main/default/staticresources/MapsStyles/images/MapView/esri_terrain.png</samp></li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>