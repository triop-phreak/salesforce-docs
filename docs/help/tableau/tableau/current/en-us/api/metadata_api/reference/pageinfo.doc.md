---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f102831b63c06fd851ecb6090db13483f1546ec250b9ec634220d8c30b25b608
title: PageInfo
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/pageinfo.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/pageinfo.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: ab625d0ccec12c113b772c141909dc60d15c4735b71dbbfbb771554f90b51faf
---
_menu_ Types

OBJECT

# PageInfo

Information about pagination in a connection

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type PageInfo {  - # Indicates if there are more objects to fetch - hasNextPage: [Boolean](https://help.tableau.com/current/api/metadata_api/en-us/reference/boolean.doc.html)!  - # Cursor to use in subsequent query to fetch next page of objects - endCursor: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html) - }   `

## [_link_](#require-by) Require by

- [AnalyticsFieldsConnection_Connection Type for AnalyticsField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/analyticsfieldsconnection.doc.html "AnalyticsFieldsConnection - Connection Type for AnalyticsField")

- [AskDataExtensionsConnection_Connection Type for AskDataExtension_](https://help.tableau.com/current/api/metadata_api/en-us/reference/askdataextensionsconnection.doc.html "AskDataExtensionsConnection - Connection Type for AskDataExtension")

- [BinFieldsConnection_Connection Type for BinField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/binfieldsconnection.doc.html "BinFieldsConnection - Connection Type for BinField")

- [CalculatedFieldsConnection_Connection Type for CalculatedField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/calculatedfieldsconnection.doc.html "CalculatedFieldsConnection - Connection Type for CalculatedField")

- [CanHaveLabelsesConnection_Connection Type for CanHaveLabels_](https://help.tableau.com/current/api/metadata_api/en-us/reference/canhavelabelsesconnection.doc.html "CanHaveLabelsesConnection - Connection Type for CanHaveLabels")

- [CertifiablesConnection_Connection Type for Certifiable_](https://help.tableau.com/current/api/metadata_api/en-us/reference/certifiablesconnection.doc.html "CertifiablesConnection - Connection Type for Certifiable")

- [CloudFilesConnection_Connection Type for CloudFile_](https://help.tableau.com/current/api/metadata_api/en-us/reference/cloudfilesconnection.doc.html "CloudFilesConnection - Connection Type for CloudFile")

- [ColumnFieldsConnection_Connection Type for ColumnField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/columnfieldsconnection.doc.html "ColumnFieldsConnection - Connection Type for ColumnField")

- [ColumnsConnection_Connection Type for Column_](https://help.tableau.com/current/api/metadata_api/en-us/reference/columnsconnection.doc.html "ColumnsConnection - Connection Type for Column")

- [CombinedFieldsConnection_Connection Type for CombinedField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/combinedfieldsconnection.doc.html "CombinedFieldsConnection - Connection Type for CombinedField")

- [CombinedSetFieldsConnection_Connection Type for CombinedSetField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/combinedsetfieldsconnection.doc.html "CombinedSetFieldsConnection - Connection Type for CombinedSetField")

- [CustomSQLTablesConnection_Connection Type for CustomSQLTable_](https://help.tableau.com/current/api/metadata_api/en-us/reference/customsqltablesconnection.doc.html "CustomSQLTablesConnection - Connection Type for CustomSQLTable")

- [DashboardsConnection_Connection Type for Dashboard_](https://help.tableau.com/current/api/metadata_api/en-us/reference/dashboardsconnection.doc.html "DashboardsConnection - Connection Type for Dashboard")

- [DatabasesConnection_Connection Type for Database_](https://help.tableau.com/current/api/metadata_api/en-us/reference/databasesconnection.doc.html "DatabasesConnection - Connection Type for Database")

- [DatabaseServersConnection_Connection Type for DatabaseServer_](https://help.tableau.com/current/api/metadata_api/en-us/reference/databaseserversconnection.doc.html "DatabaseServersConnection - Connection Type for DatabaseServer")

- [DatabaseTablesConnection_Connection Type for DatabaseTable_](https://help.tableau.com/current/api/metadata_api/en-us/reference/databasetablesconnection.doc.html "DatabaseTablesConnection - Connection Type for DatabaseTable")

- [DataCloudsConnection_Connection Type for DataCloud_](https://help.tableau.com/current/api/metadata_api/en-us/reference/datacloudsconnection.doc.html "DataCloudsConnection - Connection Type for DataCloud")

- [DataFieldsConnection_Connection Type for DataField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/datafieldsconnection.doc.html "DataFieldsConnection - Connection Type for DataField")

- [DataQualityCertificationsConnection_Connection Type for DataQualityCertification_](https://help.tableau.com/current/api/metadata_api/en-us/reference/dataqualitycertificationsconnection.doc.html "DataQualityCertificationsConnection - Connection Type for DataQualityCertification")

- [DataQualityWarningsConnection_Connection Type for DataQualityWarning_](https://help.tableau.com/current/api/metadata_api/en-us/reference/dataqualitywarningsconnection.doc.html "DataQualityWarningsConnection - Connection Type for DataQualityWarning")

- [DatasourceFieldsConnection_Connection Type for DatasourceField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/datasourcefieldsconnection.doc.html "DatasourceFieldsConnection - Connection Type for DatasourceField")

- [DatasourceFiltersConnection_Connection Type for DatasourceFilter_](https://help.tableau.com/current/api/metadata_api/en-us/reference/datasourcefiltersconnection.doc.html "DatasourceFiltersConnection - Connection Type for DatasourceFilter")

- [DatasourcesConnection_Connection Type for Datasource_](https://help.tableau.com/current/api/metadata_api/en-us/reference/datasourcesconnection.doc.html "DatasourcesConnection - Connection Type for Datasource")

- [EmbeddedDatasourcesConnection_Connection Type for EmbeddedDatasource_](https://help.tableau.com/current/api/metadata_api/en-us/reference/embeddeddatasourcesconnection.doc.html "EmbeddedDatasourcesConnection - Connection Type for EmbeddedDatasource")

- [FieldReferencingFieldsConnection_Connection Type for FieldReferencingField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/fieldreferencingfieldsconnection.doc.html "FieldReferencingFieldsConnection - Connection Type for FieldReferencingField")

- [FieldsConnection_Connection Type for Field_](https://help.tableau.com/current/api/metadata_api/en-us/reference/fieldsconnection.doc.html "FieldsConnection - Connection Type for Field")

- [FilesConnection_Connection Type for File_](https://help.tableau.com/current/api/metadata_api/en-us/reference/filesconnection.doc.html "FilesConnection - Connection Type for File")

- [FlowColumnInputFieldsConnection_Connection Type for FlowColumnInputField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowcolumninputfieldsconnection.doc.html "FlowColumnInputFieldsConnection - Connection Type for FlowColumnInputField")

- [FlowColumnOutputFieldsConnection_Connection Type for FlowColumnOutputField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowcolumnoutputfieldsconnection.doc.html "FlowColumnOutputFieldsConnection - Connection Type for FlowColumnOutputField")

- [FlowFieldInputFieldsConnection_Connection Type for FlowFieldInputField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowfieldinputfieldsconnection.doc.html "FlowFieldInputFieldsConnection - Connection Type for FlowFieldInputField")

- [FlowFieldOutputFieldsConnection_Connection Type for FlowFieldOutputField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowfieldoutputfieldsconnection.doc.html "FlowFieldOutputFieldsConnection - Connection Type for FlowFieldOutputField")

- [FlowInputFieldsConnection_Connection Type for FlowInputField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowinputfieldsconnection.doc.html "FlowInputFieldsConnection - Connection Type for FlowInputField")

- [FlowOutputFieldsConnection_Connection Type for FlowOutputField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowoutputfieldsconnection.doc.html "FlowOutputFieldsConnection - Connection Type for FlowOutputField")

- [FlowOutputStepsConnection_Connection Type for FlowOutputStep_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowoutputstepsconnection.doc.html "FlowOutputStepsConnection - Connection Type for FlowOutputStep")

- [FlowsConnection_Connection Type for Flow_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowsconnection.doc.html "FlowsConnection - Connection Type for Flow")

- [GenericLabelsConnection_Connection Type for GenericLabel_](https://help.tableau.com/current/api/metadata_api/en-us/reference/genericlabelsconnection.doc.html "GenericLabelsConnection - Connection Type for GenericLabel")

- [GroupFieldsConnection_Connection Type for GroupField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/groupfieldsconnection.doc.html "GroupFieldsConnection - Connection Type for GroupField")

- [HierarchyFieldsConnection_Connection Type for HierarchyField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/hierarchyfieldsconnection.doc.html "HierarchyFieldsConnection - Connection Type for HierarchyField")

- [LabelsConnection_Connection Type for Label_](https://help.tableau.com/current/api/metadata_api/en-us/reference/labelsconnection.doc.html "LabelsConnection - Connection Type for Label")

- [LensesConnection_Connection Type for Lens_](https://help.tableau.com/current/api/metadata_api/en-us/reference/lensesconnection.doc.html "LensesConnection - Connection Type for Lens")

- [LensFieldsConnection_Connection Type for LensField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/lensfieldsconnection.doc.html "LensFieldsConnection - Connection Type for LensField")

- [LinkedFlowsConnection_Connection Type for LinkedFlow_](https://help.tableau.com/current/api/metadata_api/en-us/reference/linkedflowsconnection.doc.html "LinkedFlowsConnection - Connection Type for LinkedFlow")

- [MetricDefinitionsConnection_Connection Type for MetricDefinition_](https://help.tableau.com/current/api/metadata_api/en-us/reference/metricdefinitionsconnection.doc.html "MetricDefinitionsConnection - Connection Type for MetricDefinition")

- [MetricsConnection_Connection Type for Metric_](https://help.tableau.com/current/api/metadata_api/en-us/reference/metricsconnection.doc.html "MetricsConnection - Connection Type for Metric")

- [NodesConnection_Connection Type for Node_](https://help.tableau.com/current/api/metadata_api/en-us/reference/nodesconnection.doc.html "NodesConnection - Connection Type for Node")

- [ParametersConnection_Connection Type for Parameter_](https://help.tableau.com/current/api/metadata_api/en-us/reference/parametersconnection.doc.html "ParametersConnection - Connection Type for Parameter")

- [PublishedDatasourcesConnection_Connection Type for PublishedDatasource_](https://help.tableau.com/current/api/metadata_api/en-us/reference/publisheddatasourcesconnection.doc.html "PublishedDatasourcesConnection - Connection Type for PublishedDatasource")

- [SetFieldsConnection_Connection Type for SetField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/setfieldsconnection.doc.html "SetFieldsConnection - Connection Type for SetField")

- [SheetsConnection_Connection Type for Sheet_](https://help.tableau.com/current/api/metadata_api/en-us/reference/sheetsconnection.doc.html "SheetsConnection - Connection Type for Sheet")

- [TableAdditionalDetailsesConnection_Connection Type for TableAdditionalDetails_](https://help.tableau.com/current/api/metadata_api/en-us/reference/tableadditionaldetailsesconnection.doc.html "TableAdditionalDetailsesConnection - Connection Type for TableAdditionalDetails")

- [TableauSitesConnection_Connection Type for TableauSite_](https://help.tableau.com/current/api/metadata_api/en-us/reference/tableausitesconnection.doc.html "TableauSitesConnection - Connection Type for TableauSite")

- [TableauUsersConnection_Connection Type for TableauUser_](https://help.tableau.com/current/api/metadata_api/en-us/reference/tableauusersconnection.doc.html "TableauUsersConnection - Connection Type for TableauUser")

- [TablesConnection_Connection Type for Table_](https://help.tableau.com/current/api/metadata_api/en-us/reference/tablesconnection.doc.html "TablesConnection - Connection Type for Table")

- [TaggablesConnection_Connection Type for Taggable_](https://help.tableau.com/current/api/metadata_api/en-us/reference/taggablesconnection.doc.html "TaggablesConnection - Connection Type for Taggable")

- [TagsConnection_Connection Type for Tag_](https://help.tableau.com/current/api/metadata_api/en-us/reference/tagsconnection.doc.html "TagsConnection - Connection Type for Tag")

- [ViewsConnection_Connection Type for View_](https://help.tableau.com/current/api/metadata_api/en-us/reference/viewsconnection.doc.html "ViewsConnection - Connection Type for View")

- [VirtualConnectionsConnection_Connection Type for VirtualConnection_](https://help.tableau.com/current/api/metadata_api/en-us/reference/virtualconnectionsconnection.doc.html "VirtualConnectionsConnection - Connection Type for VirtualConnection")

- [VirtualConnectionTablesConnection_Connection Type for VirtualConnectionTable_](https://help.tableau.com/current/api/metadata_api/en-us/reference/virtualconnectiontablesconnection.doc.html "VirtualConnectionTablesConnection - Connection Type for VirtualConnectionTable")

- [WarnablesConnection_Connection Type for Warnable_](https://help.tableau.com/current/api/metadata_api/en-us/reference/warnablesconnection.doc.html "WarnablesConnection - Connection Type for Warnable")

- [WebDataConnectorsConnection_Connection Type for WebDataConnector_](https://help.tableau.com/current/api/metadata_api/en-us/reference/webdataconnectorsconnection.doc.html "WebDataConnectorsConnection - Connection Type for WebDataConnector")

- [WorkbooksConnection_Connection Type for Workbook_](https://help.tableau.com/current/api/metadata_api/en-us/reference/workbooksconnection.doc.html "WorkbooksConnection - Connection Type for Workbook")