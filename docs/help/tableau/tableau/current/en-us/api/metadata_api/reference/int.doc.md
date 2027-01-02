---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0197d8423e1143554eba6708b021e59cc794673a3febf612a8c60f1e11607bb1
title: Int
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/int.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 6ddae0208645344e40298e99943d5297b3da7d05d05f9e4b3f024286ca22e9e3
---
_menu_ Types

SCALAR

# Int

Built-in Int

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - scalar Int   `

## [_link_](#require-by) Require by

- [AnalyticsField_Base GraphQL type for a field containing analytics metadata_](https://help.tableau.com/current/api/metadata_api/en-us/reference/analyticsfield.doc.html "AnalyticsField - Base GraphQL type for a field containing analytics metadata")

- [AnalyticsFieldsConnection_Connection Type for AnalyticsField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/analyticsfieldsconnection.doc.html "AnalyticsFieldsConnection - Connection Type for AnalyticsField")

- [AskDataExtensionsConnection_Connection Type for AskDataExtension_](https://help.tableau.com/current/api/metadata_api/en-us/reference/askdataextensionsconnection.doc.html "AskDataExtensionsConnection - Connection Type for AskDataExtension")

- [BinField_GraphQL type for a binned continuous measure field. See https://onlinehelp.tableau.com/current/pro/desktop/en-us/calculations\_bins.html_](https://help.tableau.com/current/api/metadata_api/en-us/reference/binfield.doc.html "BinField - GraphQL type for a binned continuous measure field. See https://onlinehelp.tableau.com/current/pro/desktop/en-us/calculations_bins.html")

- [BinFieldsConnection_Connection Type for BinField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/binfieldsconnection.doc.html "BinFieldsConnection - Connection Type for BinField")

- [CalculatedField_GraphQL type for a calculated field. See https://onlinehelp.tableau.com/current/pro/desktop/en-us/calculations\_calculatedfields.html_](https://help.tableau.com/current/api/metadata_api/en-us/reference/calculatedfield.doc.html "CalculatedField - GraphQL type for a calculated field. See https://onlinehelp.tableau.com/current/pro/desktop/en-us/calculations_calculatedfields.html")

- [CalculatedFieldsConnection_Connection Type for CalculatedField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/calculatedfieldsconnection.doc.html "CalculatedFieldsConnection - Connection Type for CalculatedField")

- [CanHaveLabels_A content item that can have labels. \*Available in Tableau Cloud March 2023 / Server 2023.1 and later.\*_](https://help.tableau.com/current/api/metadata_api/en-us/reference/canhavelabels.doc.html "CanHaveLabels - A content item that can have labels.  
    *Available in Tableau Cloud March 2023 / Server 2023.1 and later.*")

- [CanHaveLabelsesConnection_Connection Type for CanHaveLabels_](https://help.tableau.com/current/api/metadata_api/en-us/reference/canhavelabelsesconnection.doc.html "CanHaveLabelsesConnection - Connection Type for CanHaveLabels")

- [Certifiable_A content item that can be certified_](https://help.tableau.com/current/api/metadata_api/en-us/reference/certifiable.doc.html "Certifiable - A content item that can be certified")

- [CertifiablesConnection_Connection Type for Certifiable_](https://help.tableau.com/current/api/metadata_api/en-us/reference/certifiablesconnection.doc.html "CertifiablesConnection - Connection Type for Certifiable")

- [CloudFile_A cloud file connection_](https://help.tableau.com/current/api/metadata_api/en-us/reference/cloudfile.doc.html "CloudFile - A cloud file connection")

- [CloudFilesConnection_Connection Type for CloudFile_](https://help.tableau.com/current/api/metadata_api/en-us/reference/cloudfilesconnection.doc.html "CloudFilesConnection - Connection Type for CloudFile")

- [Column_GraphQL type for a table column_](https://help.tableau.com/current/api/metadata_api/en-us/reference/column.doc.html "Column - GraphQL type for a table column")

- [ColumnField_ColumnFields are a type of field which directly connects to a column in some type of table._](https://help.tableau.com/current/api/metadata_api/en-us/reference/columnfield.doc.html "ColumnField - ColumnFields are a type of field which directly connects to a column in some type of table.")

- [ColumnFieldsConnection_Connection Type for ColumnField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/columnfieldsconnection.doc.html "ColumnFieldsConnection - Connection Type for ColumnField")

- [ColumnsConnection_Connection Type for Column_](https://help.tableau.com/current/api/metadata_api/en-us/reference/columnsconnection.doc.html "ColumnsConnection - Connection Type for Column")

- [CombinedField_GraphQL type for a combined field. Combined fields concatanate fields together into one string._](https://help.tableau.com/current/api/metadata_api/en-us/reference/combinedfield.doc.html "CombinedField - GraphQL type for a combined field. Combined fields concatanate fields together into one string.")

- [CombinedFieldsConnection_Connection Type for CombinedField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/combinedfieldsconnection.doc.html "CombinedFieldsConnection - Connection Type for CombinedField")

- [CombinedSetField_GraphQL type for a combined set field. See https://onlinehelp.tableau.com/current/pro/desktop/en-us/sortgroup\_sets\_create.html#Combine_](https://help.tableau.com/current/api/metadata_api/en-us/reference/combinedsetfield.doc.html "CombinedSetField - GraphQL type for a combined set field. See https://onlinehelp.tableau.com/current/pro/desktop/en-us/sortgroup_sets_create.html#Combine")

- [CombinedSetFieldsConnection_Connection Type for CombinedSetField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/combinedsetfieldsconnection.doc.html "CombinedSetFieldsConnection - Connection Type for CombinedSetField")

- [CustomSQLTable_A table that represents the result of evaluating a custom SQL query. These "tables" are owned by the Tableau data source (embedded or published) which contains the SQL query, so they only exist within that data source._](https://help.tableau.com/current/api/metadata_api/en-us/reference/customsqltable.doc.html "CustomSQLTable - A table that represents the result of evaluating a custom SQL query. These \"tables\" are owned by the Tableau data source (embedded or published) which contains the SQL query, so they only exist within that data source.")

- [CustomSQLTablesConnection_Connection Type for CustomSQLTable_](https://help.tableau.com/current/api/metadata_api/en-us/reference/customsqltablesconnection.doc.html "CustomSQLTablesConnection - Connection Type for CustomSQLTable")

- [Dashboard_A dashboard contained in a published workbook._](https://help.tableau.com/current/api/metadata_api/en-us/reference/dashboard.doc.html "Dashboard - A dashboard contained in a published workbook.")

- [DashboardsConnection_Connection Type for Dashboard_](https://help.tableau.com/current/api/metadata_api/en-us/reference/dashboardsconnection.doc.html "DashboardsConnection - Connection Type for Dashboard")

- [Database_A database containing tables_](https://help.tableau.com/current/api/metadata_api/en-us/reference/database.doc.html "Database - A database containing tables")

- [DatabasesConnection_Connection Type for Database_](https://help.tableau.com/current/api/metadata_api/en-us/reference/databasesconnection.doc.html "DatabasesConnection - Connection Type for Database")

- [DatabaseServer_A database server connection_](https://help.tableau.com/current/api/metadata_api/en-us/reference/databaseserver.doc.html "DatabaseServer - A database server connection")

- [DatabaseServersConnection_Connection Type for DatabaseServer_](https://help.tableau.com/current/api/metadata_api/en-us/reference/databaseserversconnection.doc.html "DatabaseServersConnection - Connection Type for DatabaseServer")

- [DatabaseTable_A table that is contained in a database_](https://help.tableau.com/current/api/metadata_api/en-us/reference/databasetable.doc.html "DatabaseTable - A table that is contained in a database")

- [DatabaseTablesConnection_Connection Type for DatabaseTable_](https://help.tableau.com/current/api/metadata_api/en-us/reference/databasetablesconnection.doc.html "DatabaseTablesConnection - Connection Type for DatabaseTable")

- [DataCloud_A Data Cloud connection \*Available in Tableau Cloud February 2024 / Server 2024.2 and later.\*_](https://help.tableau.com/current/api/metadata_api/en-us/reference/datacloud.doc.html "DataCloud - A Data Cloud connection  
    *Available in Tableau Cloud February 2024 / Server 2024.2 and later.*")

- [DataCloudsConnection_Connection Type for DataCloud_](https://help.tableau.com/current/api/metadata_api/en-us/reference/datacloudsconnection.doc.html "DataCloudsConnection - Connection Type for DataCloud")

- [DataField_Base GraphQL type for a field containing data. Most types of Fields will implement this interface with exceptions like HierarchyField._](https://help.tableau.com/current/api/metadata_api/en-us/reference/datafield.doc.html "DataField - Base GraphQL type for a field containing data. Most types of Fields will implement this interface with exceptions like HierarchyField.")

- [DataFieldsConnection_Connection Type for DataField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/datafieldsconnection.doc.html "DataFieldsConnection - Connection Type for DataField")

- [DataQualityCertificationsConnection_Connection Type for DataQualityCertification_](https://help.tableau.com/current/api/metadata_api/en-us/reference/dataqualitycertificationsconnection.doc.html "DataQualityCertificationsConnection - Connection Type for DataQualityCertification")

- [DataQualityWarningsConnection_Connection Type for DataQualityWarning_](https://help.tableau.com/current/api/metadata_api/en-us/reference/dataqualitywarningsconnection.doc.html "DataQualityWarningsConnection - Connection Type for DataQualityWarning")

- [Datasource_Root GraphQL type for embedded and published data sources Data sources are a way to represent how Tableau Desktop and Tableau Server model and connect to data. Data sources can be published separately, as a published data source, or may be contained in a workbook as an embedded data source. See https://onlinehelp.tableau.com/current/server/en-us/datasource.htm_](https://help.tableau.com/current/api/metadata_api/en-us/reference/datasource.doc.html "Datasource - Root GraphQL type for embedded and published data sources
    Data sources are a way to represent how Tableau Desktop and Tableau Server model and connect to data. Data sources can be published separately, as a published data source, or may be contained in a workbook as an embedded data source.
    See https://onlinehelp.tableau.com/current/server/en-us/datasource.htm")

- [DatasourceField_GraphQL type for a data source field. Data source fields can only exist in embedded data sources which connect to a published data source. A data source field is an embedded data source's 'layered' representation of a field that already exists in the published data source and is mostly a copy of the field in the published data source. Data source fields can get their own descriptions and renames local to the embedded data source, but cannot otherwise be modified in the embedded data source._](https://help.tableau.com/current/api/metadata_api/en-us/reference/datasourcefield.doc.html "DatasourceField - GraphQL type for a data source field. Data source fields can only exist in embedded data sources which connect to a published data source. A data source field is an embedded data source's 'layered' representation of a field that already exists in the published data source and is mostly a copy of the field in the published data source. Data source fields can get their own descriptions and renames local to the embedded data source, but cannot otherwise be modified in the embedded data source.")

- [DatasourceFieldsConnection_Connection Type for DatasourceField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/datasourcefieldsconnection.doc.html "DatasourceFieldsConnection - Connection Type for DatasourceField")

- [DatasourceFiltersConnection_Connection Type for DatasourceFilter_](https://help.tableau.com/current/api/metadata_api/en-us/reference/datasourcefiltersconnection.doc.html "DatasourceFiltersConnection - Connection Type for DatasourceFilter")

- [DatasourcesConnection_Connection Type for Datasource_](https://help.tableau.com/current/api/metadata_api/en-us/reference/datasourcesconnection.doc.html "DatasourcesConnection - Connection Type for Datasource")

- [EmbeddedDatasource_A data source embedded in a workbook_](https://help.tableau.com/current/api/metadata_api/en-us/reference/embeddeddatasource.doc.html "EmbeddedDatasource - A data source embedded in a workbook")

- [EmbeddedDatasourcesConnection_Connection Type for EmbeddedDatasource_](https://help.tableau.com/current/api/metadata_api/en-us/reference/embeddeddatasourcesconnection.doc.html "EmbeddedDatasourcesConnection - Connection Type for EmbeddedDatasource")

- [Field_Base GraphQL type for a field_](https://help.tableau.com/current/api/metadata_api/en-us/reference/field.doc.html "Field - Base GraphQL type for a field")

- [FieldReferencingField_Base GraphQL type for a field that references another field. For example, a CalculatedField can reference a ColumnField in its formula._](https://help.tableau.com/current/api/metadata_api/en-us/reference/fieldreferencingfield.doc.html "FieldReferencingField - Base GraphQL type for a field that references another field. For example, a CalculatedField can reference a ColumnField in its formula.")

- [FieldReferencingFieldsConnection_Connection Type for FieldReferencingField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/fieldreferencingfieldsconnection.doc.html "FieldReferencingFieldsConnection - Connection Type for FieldReferencingField")

- [FieldsConnection_Connection Type for Field_](https://help.tableau.com/current/api/metadata_api/en-us/reference/fieldsconnection.doc.html "FieldsConnection - Connection Type for Field")

- [File_A file connection_](https://help.tableau.com/current/api/metadata_api/en-us/reference/file.doc.html "File - A file connection")

- [FilesConnection_Connection Type for File_](https://help.tableau.com/current/api/metadata_api/en-us/reference/filesconnection.doc.html "FilesConnection - Connection Type for File")

- [Flow_Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc._](https://help.tableau.com/current/api/metadata_api/en-us/reference/flow.doc.html "Flow - Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc.")

- [FlowColumnInputField_Column input field implementation_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowcolumninputfield.doc.html "FlowColumnInputField - Column input field implementation")

- [FlowColumnInputFieldsConnection_Connection Type for FlowColumnInputField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowcolumninputfieldsconnection.doc.html "FlowColumnInputFieldsConnection - Connection Type for FlowColumnInputField")

- [FlowColumnOutputField_Column output field implementation_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowcolumnoutputfield.doc.html "FlowColumnOutputField - Column output field implementation")

- [FlowColumnOutputFieldsConnection_Connection Type for FlowColumnOutputField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowcolumnoutputfieldsconnection.doc.html "FlowColumnOutputFieldsConnection - Connection Type for FlowColumnOutputField")

- [FlowFieldInputField_Field input field implementation_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowfieldinputfield.doc.html "FlowFieldInputField - Field input field implementation")

- [FlowFieldInputFieldsConnection_Connection Type for FlowFieldInputField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowfieldinputfieldsconnection.doc.html "FlowFieldInputFieldsConnection - Connection Type for FlowFieldInputField")

- [FlowFieldOutputField_Field output field implementation_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowfieldoutputfield.doc.html "FlowFieldOutputField - Field output field implementation")

- [FlowFieldOutputFieldsConnection_Connection Type for FlowFieldOutputField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowfieldoutputfieldsconnection.doc.html "FlowFieldOutputFieldsConnection - Connection Type for FlowFieldOutputField")

- [FlowInputField_A wrapper for an input field contained in a published flow._](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowinputfield.doc.html "FlowInputField - A wrapper for an input field contained in a published flow.")

- [FlowInputFieldsConnection_Connection Type for FlowInputField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowinputfieldsconnection.doc.html "FlowInputFieldsConnection - Connection Type for FlowInputField")

- [FlowOutputField_A wrapper for an output field contained in a published flow._](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowoutputfield.doc.html "FlowOutputField - A wrapper for an output field contained in a published flow.")

- [FlowOutputFieldsConnection_Connection Type for FlowOutputField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowoutputfieldsconnection.doc.html "FlowOutputFieldsConnection - Connection Type for FlowOutputField")

- [FlowOutputStep_A flow output step_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowoutputstep.doc.html "FlowOutputStep - A flow output step")

- [FlowOutputStepsConnection_Connection Type for FlowOutputStep_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowoutputstepsconnection.doc.html "FlowOutputStepsConnection - Connection Type for FlowOutputStep")

- [FlowsConnection_Connection Type for Flow_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowsconnection.doc.html "FlowsConnection - Connection Type for Flow")

- [GenericLabelsConnection_Connection Type for GenericLabel_](https://help.tableau.com/current/api/metadata_api/en-us/reference/genericlabelsconnection.doc.html "GenericLabelsConnection - Connection Type for GenericLabel")

- [GroupField_GraphQL type for a group field. See https://onlinehelp.tableau.com/current/pro/desktop/en-us/sortgroup\_groups\_creating.html_](https://help.tableau.com/current/api/metadata_api/en-us/reference/groupfield.doc.html "GroupField - GraphQL type for a group field. See https://onlinehelp.tableau.com/current/pro/desktop/en-us/sortgroup_groups_creating.html")

- [GroupFieldsConnection_Connection Type for GroupField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/groupfieldsconnection.doc.html "GroupFieldsConnection - Connection Type for GroupField")

- [HierarchyField_GraphQL type for a hierarchy. See https://onlinehelp.tableau.com/current/pro/desktop/en-us/qs\_hierarchies.html_](https://help.tableau.com/current/api/metadata_api/en-us/reference/hierarchyfield.doc.html "HierarchyField - GraphQL type for a hierarchy. See https://onlinehelp.tableau.com/current/pro/desktop/en-us/qs_hierarchies.html")

- [HierarchyFieldsConnection_Connection Type for HierarchyField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/hierarchyfieldsconnection.doc.html "HierarchyFieldsConnection - Connection Type for HierarchyField")

- [InheritedStringResult_Wrapper type containing the inherited result_](https://help.tableau.com/current/api/metadata_api/en-us/reference/inheritedstringresult.doc.html "InheritedStringResult - Wrapper type containing the inherited result")

- [LabelsConnection_Connection Type for Label_](https://help.tableau.com/current/api/metadata_api/en-us/reference/labelsconnection.doc.html "LabelsConnection - Connection Type for Label")

- [Lens_Lenses are curated, embeddable Ask Data experiences. \*Introduced in Tableau Cloud June 2022 / Server 2022.3.\* \*Retired in Tableau Cloud February 2024 / Server 2024.2.\*_](https://help.tableau.com/current/api/metadata_api/en-us/reference/lens.doc.html "Lens - Lenses are curated, embeddable Ask Data experiences.  
    *Introduced in Tableau Cloud June 2022 / Server 2022.3.*  
    *Retired in Tableau Cloud February 2024 / Server 2024.2.*")

- [LensesConnection_Connection Type for Lens_](https://help.tableau.com/current/api/metadata_api/en-us/reference/lensesconnection.doc.html "LensesConnection - Connection Type for Lens")

- [LensFieldsConnection_Connection Type for LensField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/lensfieldsconnection.doc.html "LensFieldsConnection - Connection Type for LensField")

- [LinkedFlowsConnection_Connection Type for LinkedFlow_](https://help.tableau.com/current/api/metadata_api/en-us/reference/linkedflowsconnection.doc.html "LinkedFlowsConnection - Connection Type for LinkedFlow")

- [Metric_Metrics are time series data constructed from fields contained in views. \*Retired in Tableau Cloud February 2024 / Server 2024.2.\*_](https://help.tableau.com/current/api/metadata_api/en-us/reference/metric.doc.html "Metric - Metrics are time series data constructed from fields contained in views.  
    *Retired in Tableau Cloud February 2024 / Server 2024.2.*")

- [MetricDefinition_A Tableau Pulse metric definition. \*Available in Tableau Cloud June 2024 and later. Tableau Pulse is not available in Tableau Server.\*_](https://help.tableau.com/current/api/metadata_api/en-us/reference/metricdefinition.doc.html "MetricDefinition - A Tableau Pulse metric definition.  
    *Available in Tableau Cloud June 2024 and later. Tableau Pulse is not available in Tableau Server.*")

- [MetricDefinitionsConnection_Connection Type for MetricDefinition_](https://help.tableau.com/current/api/metadata_api/en-us/reference/metricdefinitionsconnection.doc.html "MetricDefinitionsConnection - Connection Type for MetricDefinition")

- [MetricsConnection_Connection Type for Metric_](https://help.tableau.com/current/api/metadata_api/en-us/reference/metricsconnection.doc.html "MetricsConnection - Connection Type for Metric")

- [NodesConnection_Connection Type for Node_](https://help.tableau.com/current/api/metadata_api/en-us/reference/nodesconnection.doc.html "NodesConnection - Connection Type for Node")

- [Parameter_Tableau Parameter. For more info see https://onlinehelp.tableau.com/current/pro/desktop/en-us/parameters\_create.html_](https://help.tableau.com/current/api/metadata_api/en-us/reference/parameter.doc.html "Parameter - Tableau Parameter. For more info see https://onlinehelp.tableau.com/current/pro/desktop/en-us/parameters_create.html")

- [ParametersConnection_Connection Type for Parameter_](https://help.tableau.com/current/api/metadata_api/en-us/reference/parametersconnection.doc.html "ParametersConnection - Connection Type for Parameter")

- [PublishedDatasource_A Tableau data source that has been published separately to Tableau Server. It can be used by multiple workbooks._](https://help.tableau.com/current/api/metadata_api/en-us/reference/publisheddatasource.doc.html "PublishedDatasource - A Tableau data source that has been published separately to Tableau Server. It can be used by multiple workbooks.")

- [PublishedDatasourcesConnection_Connection Type for PublishedDatasource_](https://help.tableau.com/current/api/metadata_api/en-us/reference/publisheddatasourcesconnection.doc.html "PublishedDatasourcesConnection - Connection Type for PublishedDatasource")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")

- [SetField_GraphQL type for a set field. See https://onlinehelp.tableau.com/current/pro/desktop/en-us/sortgroup\_sets\_create.html_](https://help.tableau.com/current/api/metadata_api/en-us/reference/setfield.doc.html "SetField - GraphQL type for a set field. See https://onlinehelp.tableau.com/current/pro/desktop/en-us/sortgroup_sets_create.html")

- [SetFieldsConnection_Connection Type for SetField_](https://help.tableau.com/current/api/metadata_api/en-us/reference/setfieldsconnection.doc.html "SetFieldsConnection - Connection Type for SetField")

- [Sheet_A sheet contained in a published workbook._](https://help.tableau.com/current/api/metadata_api/en-us/reference/sheet.doc.html "Sheet - A sheet contained in a published workbook.")

- [SheetsConnection_Connection Type for Sheet_](https://help.tableau.com/current/api/metadata_api/en-us/reference/sheetsconnection.doc.html "SheetsConnection - Connection Type for Sheet")

- [Table_A table containing columns_](https://help.tableau.com/current/api/metadata_api/en-us/reference/table.doc.html "Table - A table containing columns")

- [TableAdditionalDetails_Additional details for the DatabaseTable type \*Available in Tableau Cloud February 2024 / Server 2024.2 and later.\*_](https://help.tableau.com/current/api/metadata_api/en-us/reference/tableadditionaldetails.doc.html "TableAdditionalDetails - Additional details for the DatabaseTable type  
    *Available in Tableau Cloud February 2024 / Server 2024.2 and later.*")

- [TableAdditionalDetailsesConnection_Connection Type for TableAdditionalDetails_](https://help.tableau.com/current/api/metadata_api/en-us/reference/tableadditionaldetailsesconnection.doc.html "TableAdditionalDetailsesConnection - Connection Type for TableAdditionalDetails")

- [TableauSite_Site on Tableau server_](https://help.tableau.com/current/api/metadata_api/en-us/reference/tableausite.doc.html "TableauSite - Site on Tableau server")

- [TableauSitesConnection_Connection Type for TableauSite_](https://help.tableau.com/current/api/metadata_api/en-us/reference/tableausitesconnection.doc.html "TableauSitesConnection - Connection Type for TableauSite")

- [TableauUser_User on a site on Tableau server_](https://help.tableau.com/current/api/metadata_api/en-us/reference/tableauuser.doc.html "TableauUser - User on a site on Tableau server")

- [TableauUsersConnection_Connection Type for TableauUser_](https://help.tableau.com/current/api/metadata_api/en-us/reference/tableauusersconnection.doc.html "TableauUsersConnection - Connection Type for TableauUser")

- [TablesConnection_Connection Type for Table_](https://help.tableau.com/current/api/metadata_api/en-us/reference/tablesconnection.doc.html "TablesConnection - Connection Type for Table")

- [Tag_A tag associated with content items_](https://help.tableau.com/current/api/metadata_api/en-us/reference/tag.doc.html "Tag - A tag associated with content items")

- [Taggable_A content item that has a list of tags_](https://help.tableau.com/current/api/metadata_api/en-us/reference/taggable.doc.html "Taggable - A content item that has a list of tags")

- [TaggablesConnection_Connection Type for Taggable_](https://help.tableau.com/current/api/metadata_api/en-us/reference/taggablesconnection.doc.html "TaggablesConnection - Connection Type for Taggable")

- [TagsConnection_Connection Type for Tag_](https://help.tableau.com/current/api/metadata_api/en-us/reference/tagsconnection.doc.html "TagsConnection - Connection Type for Tag")

- [View_A view contained in a published workbook. Views can be sheets or dashboards._](https://help.tableau.com/current/api/metadata_api/en-us/reference/view.doc.html "View - A view contained in a published workbook. Views can be sheets or dashboards.")

- [ViewsConnection_Connection Type for View_](https://help.tableau.com/current/api/metadata_api/en-us/reference/viewsconnection.doc.html "ViewsConnection - Connection Type for View")

- [VirtualConnection_A virtual connection. \*Available in Tableau Cloud March 2022 / Server 2022.1 and later.\*_](https://help.tableau.com/current/api/metadata_api/en-us/reference/virtualconnection.doc.html "VirtualConnection - A virtual connection.  
    *Available in Tableau Cloud March 2022 / Server 2022.1 and later.*")

- [VirtualConnectionsConnection_Connection Type for VirtualConnection_](https://help.tableau.com/current/api/metadata_api/en-us/reference/virtualconnectionsconnection.doc.html "VirtualConnectionsConnection - Connection Type for VirtualConnection")

- [VirtualConnectionTable_A table in a virtual connection. \*Available in Tableau Cloud March 2022 / Server 2022.1 and later.\*_](https://help.tableau.com/current/api/metadata_api/en-us/reference/virtualconnectiontable.doc.html "VirtualConnectionTable - A table in a virtual connection.  
    *Available in Tableau Cloud March 2022 / Server 2022.1 and later.*")

- [VirtualConnectionTablesConnection_Connection Type for VirtualConnectionTable_](https://help.tableau.com/current/api/metadata_api/en-us/reference/virtualconnectiontablesconnection.doc.html "VirtualConnectionTablesConnection - Connection Type for VirtualConnectionTable")

- [Warnable_A content item that can have data quality warnings_](https://help.tableau.com/current/api/metadata_api/en-us/reference/warnable.doc.html "Warnable - A content item that can have data quality warnings")

- [WarnablesConnection_Connection Type for Warnable_](https://help.tableau.com/current/api/metadata_api/en-us/reference/warnablesconnection.doc.html "WarnablesConnection - Connection Type for Warnable")

- [WebDataConnector_A web data connector_](https://help.tableau.com/current/api/metadata_api/en-us/reference/webdataconnector.doc.html "WebDataConnector - A web data connector")

- [WebDataConnectorsConnection_Connection Type for WebDataConnector_](https://help.tableau.com/current/api/metadata_api/en-us/reference/webdataconnectorsconnection.doc.html "WebDataConnectorsConnection - Connection Type for WebDataConnector")

- [Workbook_Workbooks are used to package up Tableau visualizations (which are called "sheets" in the Metadata API) and data models (which are called "embedded data sources" when they are owned by a workbook)._](https://help.tableau.com/current/api/metadata_api/en-us/reference/workbook.doc.html "Workbook - Workbooks are used to package up Tableau visualizations (which are called \"sheets\" in the Metadata API) and data models (which are called \"embedded data sources\" when they are owned by a workbook).")

- [WorkbooksConnection_Connection Type for Workbook_](https://help.tableau.com/current/api/metadata_api/en-us/reference/workbooksconnection.doc.html "WorkbooksConnection - Connection Type for Workbook")