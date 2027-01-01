---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e8c13c4c6baab09ccefa577d9a630c6c2aafdb9ec11451dfb58e78c2186fc89
title: Casework Overview Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_casework_overview_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_casework_overview_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c4107a630d7eab10702a8e85bc2aa380633ca9f0b7ff351b65787346de25c81
description: Review the components that Public Sector includes for Casework Overview.
products:
  - Public Sector
release: "264"
---
# Casework Overview Components

Review the components that Public Sector includes for Casework Overview.

## Components Used in the Custody Items Page

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87036e45">COMPONENT</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87036e48">TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87036e51">DESCRIPTION</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87036e54">CHILD/INVOKED COMPONENTS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="COMPONENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e45 ">Evidence/Add Evidence</td>

            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e48 ">Omniscript</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e51 ">Lets users add a custody item as evidence for a case.</td>

            <td data-label="CHILD/INVOKED COMPONENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e54 ">
              <p>Omniscript Flexcard: AddEvidenceTitleCard </p>
              <div>
                <p>Omnistudio Data
                  Mappers: </p>
                <ul>
                  <li>PSSJICMGetCaseDetails</li>
                  <li>PSSJICMCreateContentDocuments</li>
                  <li>PSSJICMCreateCustodyItemAndCustodyItemRelation</li>
                  <li>PSSJICMCreateCustodyItemRCVRecord</li>
                  <li>PSSJICMCreateCustodyChainEntry</li>
                  <li>PSSJICMGetContatcsAccountsUsers</li>
                  <li>PSSJICMGetLocationAndAddress</li>
                  <li>PSSJICMTransformLocationAndAddress</li>
                  <li>PSSJICMCreateCollectionOfAccountsCont actsUsers</li>
                </ul>
              </div>
              <div>
                <p>Integration Procedures: </p>
                <ul>
                  <li>JICM/CreateCustodyItemAndRelatedRecords</li>
                  <li>JICM/GetProbableCustodiansOfCustodyItem</li>
                  <li>JICM/GetCustodySite</li>
                </ul>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="COMPONENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e45 ">PSSCasework OverviewShowCustodyItems</td>

            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e48 ">Omniscript Flexcard</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e51 ">Shows the count and details of all the custody items for a case.</td>

            <td data-label="CHILD/INVOKED COMPONENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e54 ">
              <p>Omniscript Flexcard:
                PSSCaseworkOverviewShowCustodyItemsInDataTable </p>
              <p style="margin-bottom:0;">Omnistudio Data
                Mapper: PSSCaseworkOverviewGetCustodyItems</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="COMPONENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e45 ">PSSCasework OverviewShowCustodyItem Details</td>

            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e48 ">Omniscript Flexcard</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e51 ">Shows all details of a custody item for a case, such as name, category, custody item entries, and regulatory code violations.</td>

            <td data-label="CHILD/INVOKED COMPONENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e54 ">Omniscript Flexcard:
              PSSCaseworkOverviewShowCustodyItemBasicDetails</td>

          </tr>
          <tr class="">
            <td data-label="COMPONENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e45 ">PSSCasework OverviewShowCustodyItem Files</td>

            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e48 ">Omniscript Flexcard</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e51 ">Shows the count and details of files for a custody item.</td>

            <td data-label="CHILD/INVOKED COMPONENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e54 ">
              <p>Omniscript Flexcard:
                PSSCaseworkOverviewShowCustodyItemFilesInDataTable </p>
              <p style="margin-bottom:0;">Omnistudio
                Data Mapper:
                PSSCaseworkOverviewGetCustodyItemContentDocuments</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="COMPONENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e45 ">PSSCasework OverviewShowCustodyChainEntries</td>

            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e48 ">Omniscript Flexcard</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e51 ">Shows the count and details of all custody chain entries for a custody item.</td>

            <td data-label="CHILD/INVOKED COMPONENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e54 ">
              <p>Omniscript Flexcard:
                PSSCaseworkOverviewShowCustodyChainEntriesInDataTable </p>
              <p style="margin-bottom:0;">Omnistudio
                Data Mapper:
                PSSCaseworkOverviewGetCustodyChainEntries</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="COMPONENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e45 ">PSSCasework OverviewShowRegulatoryCodeViolations</td>

            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e48 ">Omniscript Flexcard</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e51 ">Shows the count and details of all regulatory code violations for a custody item.</td>

            <td data-label="CHILD/INVOKED COMPONENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e54 ">
              <p>Omniscript Flexcard:
                PSSCaseworkOverviewShowRegulatoryCodeViolationsInDataTable
              </p>
              <p style="margin-bottom:0;">Omnistudio Data Mapper:
                PSSCaseworkOverviewGetRegulatoryCodeViolations</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="COMPONENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e45 ">PSSCasework OverviewShowEmptyState</td>

            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e48 ">Omniscript Flexcard</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e51 ">Shows empty state text when the page has no records to display.
            </td>

            <td data-label="CHILD/INVOKED COMPONENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e54 ">-</td>

          </tr>
        </tbody>
      </table>

## Components Used in the Case Proceedings Page

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87036e227">COMPONENT</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87036e230">TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87036e233">DESCRIPTION</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87036e236">CHILD/INVOKED COMPONENTS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="COMPONENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e227 ">PSSCaseworkOverviewShowCaseProceedings</td>

            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e230 ">Omniscript Flexcard</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e233 ">Shows the count and details of all the case proceedings for a case.</td>

            <td data-label="CHILD/INVOKED COMPONENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e236 ">
              <p>Omniscript Flexcard:
                PSSCaseworkOverviewShowCaseProceedingsInDataTable </p>
              <p style="margin-bottom:0;">Omnistudio Data
                Mapper: PSSCaseworkOverviewGetCaseProceedings</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="COMPONENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e227 ">PSSCaseworkOverviewShowCaseProceeding</td>

            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e230 ">Omniscript Flexcard</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e233 ">Shows details for a case proceeding.</td>

            <td data-label="CHILD/INVOKED COMPONENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e236 ">Omniscript Flexcard:
              PSSCaseworkOverviewShowCaseProceedingDetails</td>

          </tr>
          <tr class="">
            <td data-label="COMPONENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e227 ">PSSCaseworkOverviewShowCaseProceedingInfractions</td>

            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e230 ">Omniscript Flexcard</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e233 ">Shows the count and details of case proceeding infractions for a case proceeding.</td>

            <td data-label="CHILD/INVOKED COMPONENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e236 ">
              <p>Omniscript Flexcard:
                PSSCaseworkOverviewShowCaseProceedingInfractionsInDataTable
              </p>
              <p style="margin-bottom:0;">Omnistudio Data Mapper:
                PSSCaseworkOverviewGetCaseProceedingInfractions</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="COMPONENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e227 ">PSSCaseworkOverviewShowCaseProceedingParticipants</td>

            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e230 ">Omniscript Flexcard</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e233 ">Shows the count and details of the case proceeding participants for a case proceeding.</td>

            <td data-label="CHILD/INVOKED COMPONENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e236 ">
              <p>Omniscript Flexcard:
                PSSCaseworkOverviewShowCaseProceedingParticipants </p>
              <p style="margin-bottom:0;">Omnistudio Data
                Mapper:
                PSSCaseworkOverviewGetCaseProceedingParticipants</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="COMPONENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e227 ">PSSCaseworkOverviewShowCaseProceedingResults</td>

            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e230 ">Omniscript Flexcard</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e233 ">Shows the count and details of the case proceeding results for a case proceeding.</td>

            <td data-label="CHILD/INVOKED COMPONENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e236 ">
              <p>Omniscript Flexcard:
                PSSCaseworkOverviewShowCaseProceedingResultsInDataTable
              </p>
              <p style="margin-bottom:0;">Omnistudio Data Mapper:
                PSSCaseworkOverviewGetCaseProceedingResult</p>
            </td>

          </tr>
        </tbody>
      </table>

## Components Used in the Regulatory Code Violations Page

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.782608695652176%">
          <col style="width:14.492753623188406%">
          <col style="width:16.52173913043478%">
          <col style="width:44.20289855072464%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87036e351">COMPONENT</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87036e354">TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87036e357">DESCRIPTION</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87036e360">CHILD/INVOKED COMPONENTS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="COMPONENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e351 ">PSSCaseworkOverviewShowRegulatoryCodeViolationsForCase</td>

            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e354 ">Omniscript Flexcard</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e357 ">Shows the count and details of all regulatory code violations for a case.</td>

            <td data-label="CHILD/INVOKED COMPONENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d87036e360 ">
              <p>Omniscript Flexcard:
                PSSCaseworkOverviewShowRegulatoryCodeViolationsForCaseInDataTable
              </p>
              <p style="margin-bottom:0;">Omnistudio Data Mapper:
                PSSCaseworkOverviewGetRegulatoryCodeViolationsForCase</p>
            </td>

          </tr>
        </tbody>
      </table>