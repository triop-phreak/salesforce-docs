---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa0e2566a40823a41fdb2c473711a2c5f95aa56416575488bb86a0974eadca1c
title: Sales Insights Semantic Model DMOs, Metrics, and Calculated Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_insights_dmos.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_insights_dmos.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9dee2bcc5c9067dfe6767b1bc969d47ba488182e045ad968f5627c764f34c1f6
description: The Sales Insights semantic model includes these data model objects (DMOs), metrics, and calculated fields.
products:
  - Sales Cloud
release: "264"
---
# Sales Insights Semantic Model DMOs, Metrics, and Calculated Fields

The Sales Insights semantic model includes these data model objects (DMOs), metrics, and calculated fields.

To learn more about each asset, open the Semantic model and, in the left column, click an asset to open it and view calculations and other data information. You’ll also be able to see the C360 Semantic Model objects that are part of Sales Insights. Notice that some assets are marked as Forecasting or Sales Insights to distinguish them from other assets with similar names.

## DMOs in the Sales Insights Semantic Model

 
| Data Model Object | Fields in the Object |
| --- | --- |
| Business Period | ssot\_\_BusinessPeriodType\_\_c, ssot\_\_DataSourceId\_\_c, ssot\_\_DataSourceObjectId\_\_c, ssot\_\_EndDate\_\_c, ssot\_\_FullyQualifiedLabel\_\_c, ssot\_\_Id\_\_c, ssot\_\_IsForecastPeriod\_\_c, ssot\_\_PeriodLabel\_\_c, ssot\_\_PeriodNumber\_\_c, ssot\_\_QuarterLabel\_\_c, ssot\_\_StartDate\_\_c |
| Forecast | (in Opportunity data-based Sales Insights only) Transform Type |
| Forecasting Fact | ssot\_\_BusinessPeriodId\_\_c, ssot\_\_DataSourceId\_\_c, ssot\_\_DataSourceObjectId\_\_c, ssot\_\_ForecastingItemId\_\_c, ssot\_\_ForecastingTypeId\_\_c, ssot\_\_Id\_\_c, ssot\_\_OpportunityId\_\_c, ssot\_\_OwnerId\_\_c, ssot\_\_TargetValueNumber\_\_c |
| Forecasting Item | cdp\_sys\_record\_currency\_\_c, ssot\_\_BusinessPeriodId\_\_c, ssot\_\_DataSourceId\_\_c, ssot\_\_DataSourceObjectId\_\_c, ssot\_\_ForecastAmt\_\_c, ssot\_\_ForecastingItemCategory\_\_c, ssot\_\_ForecastingTypeId\_\_c, ssot\_\_Id\_\_c, ssot\_\_OpportunityForecastCategory\_\_c, ssot\_\_OwnerId\_\_c, ssot\_\_SystemModstamp\_\_c |
| Forecasting Item Historical Trend | cdp\_sys\_record\_currency\_\_c, ssot\_\_CreatedById\_\_c, ssot\_\_CreatedDate\_\_c, ssot\_\_DataSourceId\_\_c, ssot\_\_DataSourceObjectId\_\_c, ssot\_\_ForecastingItemId\_\_c, ssot\_\_HistoricalForecastAmt\_\_c, ssot\_\_Id\_\_c, ssot\_\_SystemModstamp\_\_c, ssot\_\_ValidFromDateTime\_\_c, ssot\_\_ValidToDateTime\_\_c |
| Forecasting Quota | cdp\_sys\_record\_currency\_\_c, ssot\_\_BusinessPeriodId\_\_c, ssot\_\_DataSourceId\_\_c, ssot\_\_DataSourceObjectId\_\_c, ssot\_\_ForecastingGroupItemId\_\_c, ssot\_\_ForecastingTypeId\_\_c, ssot\_\_Id\_\_c, ssot\_\_QuotaAmt\_\_c, ssot\_\_QuotaOwner\_\_c |
| Forecasting Type | ssot\_\_CreatedDate\_\_c, ssot\_\_DataSourceId\_\_c, ssot\_\_DataSourceObjectId\_\_c, ssot\_\_ForecastingGroupId\_\_c, ssot\_\_ForecastingRoleType\_\_c, ssot\_\_Id\_\_c, ssot\_\_IsActive\_\_c, ssot\_\_LastModifiedDate\_\_c, ssot\_\_MasterLabelText\_\_c, ssot\_\_SystemModstamp\_\_c |
| Opportunity Historical Trend | ssot\_\_CreatedDate\_\_c, ssot\_\_DataSourceId\_\_c, ssot\_\_DataSourceObjectId\_\_c, ssot\_\_EffectiveFromDate\_\_c, ssot\_\_EffectiveToDate\_\_c, ssot\_\_Id\_\_c, ssot\_\_NewAmount\_\_c, ssot\_\_NewCloseDate\_\_c, ssot\_\_NewForecastCategoryName\_\_c, ssot\_\_NewStageName\_\_c, ssot\_\_OldAmount\_\_c, ssot\_\_OldCloseDate\_\_c, ssot\_\_OldForecastCategoryName\_\_c, ssot\_\_OldStageName\_\_c, ssot\_\_OpportunityId\_\_c |
| Opportunity History | ssot\_\_CloseDate\_\_c, ssot\_\_CreatedById\_\_c, ssot\_\_CreatedDate\_\_c, ssot\_\_DataSourceId\_\_c, ssot\_\_DataSourceObjectId\_\_c, ssot\_\_ExpectedRevenueAmount\_\_c, ssot\_\_ForecastCategory\_\_c, ssot\_\_Id\_\_c, ssot\_\_OpportunityId\_\_c, ssot\_\_OpportunityStageId\_\_c, ssot\_\_PreviousCloseDate\_\_c, ssot\_\_PreviousTotalSaleAmount\_\_c, ssot\_\_ProbabilityPercent\_\_c, ssot\_\_TotalSaleAmount\_\_c |
| Opportunity Stage | ssot\_\_DataSourceId\_\_c, ssot\_\_DataSourceObjectId\_\_c, ssot\_\_DefaultForecastCategoryName\_\_c, ssot\_\_DefaultForecastCategory\_\_c, ssot\_\_DefaultProbabilityPercent\_\_c, ssot\_\_Description\_\_c, ssot\_\_Id\_\_c, ssot\_\_LabelText\_\_c, ssot\_\_Name\_\_c, ssot\_\_SortOrderNumber\_\_c |
| User\_Role\_Flattened | (in Forecast data-based Sales Insights only) Transform Type |

## Metrics in the Sales Insights Semantic Model

   
| METRIC | Measure | Time Dimension | Additional Dimensions |
| --- | --- | --- | --- |
| Active Accounts | Active Accounts | Opportunity History.Created Date | Opportunity.OwnerUser; Account.Owner; Period.Business Period Id |
| Active Accounts (Forecasting) | Is Account Active | SW\_KPI\_ActiveAccount\_TimeDimension.Created Date | SW\_KPI\_ActiveAccount\_TimeDimension.Owner; SW\_KPI\_ActiveAccount\_MeasureContext.Owner; Opportunity History Creation Timestamp |
| Average Days to Close | Average Days to Close | Opportunity.Close Date | Opportunity.Lead Source; Opportunity.Opportunity Type; Contact Point Address.State Province; Contact Point Address.City; User\_Role\_Flattened.Parent Name; User.Full Name; Account.Account Name; Opportunity.Opportunity Name; Opportunity.Opportunity Stage; Opportunity.OwnerUser; Account.Account Type |
| Average Days to Close (Forecasting) | Average Days to Close | Opportunity.Close Date | Opportunity.Lead Source; Opportunity.Opportunity Type; Contact Point Address.State Province; Contact Point Address.City; User\_Role\_Flattened.Parent Name; User.Full Name; Account.Account Name; Opportunity.Opportunity Name; Opportunity.Opportunity Stage; Opportunity.OwnerUser; Account.Account Type; Forecasting Type.Master Label |
| Average Deal Size | Average Deal Size | Opportunity.Created Date | Opportunity.Lead Source; Opportunity.Opportunity Type; User.Full Name; User\_Role\_Flattened.Parent Name; Opportunity.Opportunity Stage; Contact Point Address.State Province; Contact Point Address.Country; Opportunity.OwnerUser; Account.Account Name; Opportunity.Name; Account.Account Type |
| Average Deal Size (Forecasting) | Average Deal Size | Opportunity.Created Date | Opportunity.Lead Source; Opportunity.Opportunity Type; User.Full Name; User\_Role\_Flattened.Parent Name; Opportunity.Opportunity Stage; Contact Point Address.State Province; Contact Point Address.Country; Opportunity.OwnerUser; Account.Account Name; Opportunity.Name; Account.Account Type; Forecasting Type.Master Label |
| Best Case Forecast | Best Case Opportunities | Opportunity History.Created Date | User\_Role\_Flattened.Parent Name; Opportunity.Lead Source; Opportunity.Opportunity Stage; Contact Point Address.Country; Contact Point Address.State Province; Opportunity.OwnerUser; Account.Account Name; Opportunity.Name; Account.Account Type; User.Full Name |
| Closed Opportunities | Closed Opportunities | Opportunity.Close Date | Opportunity.Lead Source; Opportunity.Opportunity Type; Account.Bill Contact Address; User.Full Name; User\_Role\_Flattened.Parent Name; Contact Point Address.State Province; Lead.Country; Opportunity.Opportunity Stage; Account.Account Name; Account.Account Type; Opportunity.Name |
| Closed Opportunities (Forecasting) | Closed Opportunities | Opportunity.Close Date | Opportunity.Lead Source; Opportunity.Opportunity Type; Account.Bill Contact Address; User.Full Name; User\_Role\_Flattened.Parent Name; Contact Point Address.State Province; Lead.Country; Opportunity.Opportunity Stage; Account.Account Name; Account.Account Type; Opportunity.Name; Forecasting Type.Master Label |
| Closed Won (Forecasting) | Forecasting Item.Forecast Amount | Opportunity.Close Date |   |
| Closed Won Sales | Closed Opportunities | Opportunity.Close Date | Opportunity.Lead Source; Opportunity.Opportunity Type; Opportunity.OwnerUser; Opportunity.Opportunity Stage; Opportunity.Opportunity Name; Account.Account Name; Contact Point Address.State Province; Contact Point Address.City; User.Full Name; User\_Role\_Flattened.Parent Name; Account.Account Type |
| Closed Won Sales | Closed Won Opportunities | Opportunity.Close Date | User.Full Name; User\_Role\_Flattened.Parent Name; Opportunity.Lead Source; Opportunity.Opportunity Stage; Contact Point Address.State Province; Contact Point Address.Country; Opportunity.OwnerUser; Account.Account Name; Opportunity.Name; Account.Account Type; Opportunity.Opportunity Type |
| Closed Won Sales (Forecasting) | Closed Won Opportunities | Opportunity.Close Date | User.Full Name; User\_Role\_Flattened.Parent Name; Opportunity.Lead Source; Opportunity.Opportunity Stage; Contact Point Address.State Province; Contact Point Address.Country; Opportunity.OwnerUser; Account.Account Name; Opportunity.Name; Account.Account Type; Opportunity.Opportunity Type |
| Commit RI | Commit Opportunities Forecasting Field | Opportunity History.Created Date | User\_Role\_Flattened.Full Name; User\_Role\_Flattened.Parent Name; Opportunity.Lead Source; Opportunity.Opportunity Stage; Opportunity.Opportunity Type; Contact Point Address.State Province; Contact Point Address.Country; Opportunity.OwnerUser; Account.Account Name; Opportunity.Name; Account.Account Type |
| Conversion Rate | Lead Conversion Rate | Lead.Created Date | Lead.Lead Status; Lead.Lead Source; User.Full Name; Lead.City; Lead.State Province; Lead.Country |
| Converted Lead | Lead Count | Lead.Created Date | Lead.Lead Status; Lead.Lead Source; User.Full Name; Lead.City; Lead.State Province; Lead.Country |
| Converted Leads | Lead Count | Lead.Created Date | Lead.Lead Status; Lead.Lead Source; User.Full Name; Lead.City; Lead.State Province; Lead.Country |
| Converted Leads | Lead Count | Lead.Created Date | Lead.Lead Status; Lead.Lead Source; User.Full Name; Lead.City; Lead.State Province; Lead.Country |
| Open Leads | Lead Count | Lead.Created Date | Lead.Lead Status; Lead.Lead Source; User.Full Name; Lead.City; Lead.State Province; Lead.Country |
| Open Pipeline | Open pipeline | Opportunity History.Created Date | Opportunity.Lead Source; Opportunity.Opportunity Stage; Opportunity.Opportunity Type; Contact Point Address.State Province; Contact Point Address.Country; Opportunity.OwnerUser; Account.Account Name; Opportunity.Name; Account.Account Type; User.Full Name |
| Open Pipeline (Forecasting) | Open pipeline | Opportunity History.Created Date | Opportunity.Lead Source; Opportunity.Opportunity Stage; Opportunity.Opportunity Type; Contact Point Address.State Province; Contact Point Address.Country; Opportunity.OwnerUser; Account.Account Name; Opportunity.Name; Account.Account Type; User.Full Name |
| Open Opportunities Count | Open Opportunities count | Opportunity.Created Date | Forecasting Type.Master Label; Forecast.Full Name; Opportunity.Lead Source; Opportunity.Opportunity Type; Contact Point Address.City; Contact Point Address.State Province; User.Full Name |
| Projected Attainment | Projected Attainment | Closed Won Date Final | SW\_KPI\_FORECASTINGFACT\_FOR\_OWNER.Forecasting Type; SW\_KPI\_FORECASTINGFACT\_FOR\_OWNER.Owner |
| Win Rate | Win Rate | Opportunity.Close Date | Opportunity.Lead Source; Opportunity.Opportunity Type; Opportunity.OwnerUser; Opportunity.Opportunity Stage; Account.Account Name; Account.Account Type; Contact Point Address.State Province; Contact Point Address.City; User.Full Name; Opportunity.Opportunity Name |
| Win Rate (Forecasting) | Win Rate Forecasting Field | Opportunity.Close Date | Opportunity.Lead Source; Opportunity.Opportunity Type; Opportunity.OwnerUser; Opportunity.Opportunity Stage; Account.Account Name; Account.Account Type; Contact Point Address.State Province; Contact Point Address.City; User.Full Name; Opportunity.Opportunity Name; Forecast.Parent Name; Forecasting Type.Master Label |
| Won Opportunities | Closed Won Opportunities | Opportunity.Close Date | Opportunity.Lead Source; Opportunity.Opportunity Type; Opportunity.Opportunity Stage; Account.Account Name; User.Full Name; Opportunity.Opportunity Name; Account.Account Type; Opportunity.OwnerUser; Contact Point Address.State Province; Contact Point Address.City |
| Won Opportunities (Forecasting) | Closed Won Opportunities | Opportunity.Close Date | Opportunity.Lead Source; Opportunity.Opportunity Type; Opportunity.Opportunity Stage; Account.Account Name; User.Full Name; Opportunity.Opportunity Name; Account.Account Type; Opportunity.OwnerUser; Contact Point Address.State Province; Contact Point Address.City; Forecast.Parent Name; Forecasting Type.Master Label |

## Calculated Fields in the Sales Insights Semantic Model

  
| Calculated Field Name | Type | API Name |
| --- | --- | --- |
| Account Type/ Industry Toggle | Dimension | Account\_Type\_Industry\_Toggle\_clc |
| Best Case opps color coding | Dimension | Best\_Case\_opps\_color\_coding\_clc |
| Change in Stage Forecasting Field | Dimension | Change\_in\_Stage\_Forecast\_RI\_clc |
| Closed And Valid Date Flag Forecasting Field | Dimension | Closed\_And\_Valid\_Date\_Flag\_RI\_clc |
| Closed Won Date Final | Dimension | Closed\_Won\_Date\_Final\_SW\_clc |
| Created Date | Dimension | Opportunity\_CreatedDate\_clc |
| Engagement Buckets | Dimension | Engagement\_Buckets\_clc |
| High Propensity Deals | Dimension | High\_Propensity\_Deals\_clc |
| Last Stage | Dimension | Last\_Stage\_RI\_clc |
| Lead Age Ranges | Dimension | LA\_Lead\_Age\_Bucket\_RI\_clc |
| LeadConvertedDateOnly | Dimension | LeadConvertedDateOnly\_SW\_clc |
| Neglected Opportunities Count | Dimension | Total\_Neglected\_Opportunities\_RI\_clc |
| Opportunity Forecast Category | Dimension | Opportunity\_Forecast\_Category\_RI\_clc |
| Opportunity History Close Date | Dimension | Opportunity\_History\_Close\_date\_Date\_part\_Previous\_RI\_clc |
| Opportunity History Close Date | Dimension | Opportunity\_History\_Close\_date\_Date\_part\_RI\_clc |
| (Sales Insights) Percentage for Win Rates Team Graph 1 | Dimension | Percentage\_for\_Win\_Rates\_clc |
| (Sales Insights) Percentage for Win Rates Team Graph 1\_1 | Dimension | Percentage\_for\_Win\_Rates\_clc\_1 |
| (Sales Insights) Percentage for Win Rates Team Graph 1\_2 | Dimension | Percentage\_for\_Win\_Rates\_clc\_2 |
| (Sales Insights) Percentage for Win Rates Team Graph 1\_3 | Dimension | Percentage\_for\_Win\_Rates\_clc\_3 |
| Stage Progression | Dimension | StageProgression\_RI\_clc |
| Stage Progression Historic Trending | Dimension | StageProgression\_RI\_clc\_1 |
| Team Performance List Dynamic Widget 1 | Dimension | Team\_Performance\_List\_1\_Dynamic\_Widget\_RI\_clc |
| Team Performance List Dynamic Widget 1 (Forecasting) | Dimension | Team\_Performance\_List\_1\_Dynamic\_Widget\_Forecasting\_RI\_clc |
| Team Performance List Dynamic Widget 2 | Dimension | Team\_Performance\_List\_2\_Dynamic\_Widget\_RI\_clc |
| Team Performance List Dynamic Widget 2 (Forecasting) | Dimension | Team\_Performance\_List\_2\_Dynamic\_Widget\_Forecasting\_RI\_clc |
| Team Performance List Dynamic Widget 3 | Dimension | Team\_Performance\_List\_3\_Dynamic\_Widget\_RI\_clc |
| Team Performance List Dynamic Widget 3 (Forecasting) | Dimension | Team\_Performance\_List\_3\_Dynamic\_Widget\_Forecasting\_RI\_clc |
| Team Performance List Dynamic Widget 4 | Dimension | Team\_Performance\_List\_4\_Dynamic\_Widget\_RI\_clc |
| Team Performance List Dynamic Widget 4 (Forecasting) | Dimension | Team\_Performance\_List\_3\_Dynamic\_Widget\_Forecasting\_RI\_clc\_1 |
| Today String Forecasting Field | Dimension | Today\_String\_RI\_clc |
| Total Closed Opportunities | Dimension | Closed\_Lost\_Opportunities\_clc |
| Week (Month)-CloseDate | Dimension | Week\_Month\_CloseDate\_clc |
| Week -Month (Closedate) | Dimension | Week\_Month\_Closedate\_RI\_clc |
| Account Amount Per user | Measure | Account\_Amount\_clc |
| Account Amount Per user in Previous Quarter | Measure | Account\_Amount\_Per\_user\_in\_Previous\_Quarter\_clc |
| Account Per User New | Measure | Account\_Per\_User\_clc |
| Account Per User Previous Quarter | Measure | Account\_Per\_User\_Previous\_Quarter\_clc |
| Active Accounts | Measure | Active\_Accounts\_SW\_clc |
| Active Accounts Flag | Measure | Active\_Accounts\_Flag\_SW\_clc |
| Average Booking Amount | Measure | Average\_Sales\_size\_RI\_clc |
| Average Days to Close | Measure | Average\_Days\_to\_Close\_RI\_clc |
| (Sales Insights) Average Deal Size (Previous Quarter) | Measure | Average\_Deal\_Size\_Previous\_Quarter\_clc |
| Average days to close 7 days comparision | Measure | Average\_days\_to\_close\_7\_days\_comparision\_clc |
| Closed Only in last 7 Days Forecasting Field | Measure | Closed\_Only\_in\_last\_7\_Days\_RI\_clc |
| Closed Opportunities | Measure | Closed\_Opportunities\_RI\_clc |
| Closed Won Forecasting Comparision | Measure | Closed\_Won\_Forecasting\_Comparision\_clc |
| (Sales Insights) Closed Won Opportunities | Measure | Closed\_Won\_Opportunities\_RI\_clc |
| Closed Won Sales RI | Measure | Closed\_Won\_Sales\_RI\_clc |
| Closed only (previous quarter) Forecasting Field | Measure | Closed\_only\_previous\_quarter\_RI\_clc |
| Closed only Forecasting Field Historical Trend | Measure | Closed\_only\_Forecasting\_Field\_Historical\_Trend\_RI\_clc |
| Closed won Opportunities 7 days Comparision | Measure | Closed\_won\_Opportunities\_7\_days\_Comparision\_clc |
| Closed won sales Forecasting Field | Measure | Closed\_won\_sales\_Forecasting\_RI\_clc |
| Commit Forecasting 7 days Comparision | Measure | Commit\_Forecasting\_7\_days\_Comparision\_clc |
| Commit forecasting field\_Historical Trend | Measure | Commit\_Forecast\_HT\_RI\_clc |
| Commit in last 7 days Forecasting Field | Measure | Commit\_in\_last\_7\_days\_RI\_clc |
| Converted Leads | Measure | Converted\_Leads\_clc |
| Converted Leads | Measure | Converted\_Leads\_SW\_clc |
| Count Flag | Measure | Count\_Flag\_RI\_clc |
| Cumulative Closed Won Sales Forecasting Field | Measure | Cumulative\_Closed\_Won\_Sales\_RI\_clc |
| Current (Historical amount) Forecasting Field | Measure | Current\_Historical\_amount\_RI\_clc |
| Days Since last Activity | Measure | Days\_Since\_last\_Activity\_clc |
| Days Since last activity in Previous Quarter | Measure | Days\_Since\_last\_activity\_in\_Precious\_Quarter\_clc |
| Days To Close | Measure | Days\_To\_Close\_RI\_clc |
| Deals not at Risk 7 days comparison | Measure | Deals\_not\_at\_Risk\_7\_days\_comparison\_clc |
| Difference in Pipe Coverage Forecasting Field | Measure | Difference\_in\_Pipe\_Coverage\_RI\_clc |
| Fiscal Year | Measure | Fiscal\_Year\_RI\_clc |
| Future Weighted Revenue | Measure | Future\_Weighted\_Revenue\_SW\_clc |
| Gap To Quota in Last 7 Days Forecasting Field | Measure | Gap\_To\_Quota\_in\_Last\_7\_Days\_RI\_clc |
| Gap to Quota Forecasting Field | Measure | Gap\_to\_Quota\_RI\_clc |
| High Propensity 7 days Comparision | Measure | High\_Propensity\_7\_days\_Comparision\_clc |
| High Propensity Deals Count | Measure | High\_Propensity\_Deals\_Count\_clc |
| History | Measure | Opportunity\_History\_ClosedateValue\_RI\_clc |
| Is Stalled 7 days before | Measure | Is\_Stalled\_7\_days\_before\_clc |
| Is progressed 7 days before | Measure | Is\_progressed\_7\_days\_before\_clc |
| Is\_StageProgressed | Measure | Is\_StageProgressed\_clc |
| Lead Age | Measure | LA\_Lead\_Age\_RI\_clc |
| Lead Age 7 days comparison | Measure | LA\_Lead\_Age\_RI\_clc\_1\_clc |
| Lead Conversion Rate | Measure | LA\_Conversion\_Rate\_RI\_clc |
| Lead Conversion Rate 7 days comparison | Measure | Lead\_Conversion\_Rate\_7\_days\_comparison\_RI\_clc |
| Lead Converted 7 days comparison | Measure | Lead\_Converted\_7\_days\_comparison\_RI\_clc |
| Lead Count | Measure | LA\_Lead\_Count\_RI\_clc |
| Lead Open 7 days comparison | Measure | Lead\_Open\_7\_days\_comparison\_clc |
| Lost Deals | Measure | Lost\_Deals\_RI\_clc |
| Neglected 7 days comparison | Measure | Neglected\_7\_days\_comparison\_clc |
| Neglected Opportunities Amount | Measure | Neglected\_Opportunities\_Amount\_clc |
| Neglected Opportunities Count | Measure | Count\_Total\_Neglected\_Opportunities\_RI\_clc |
| No Activity Dynamic | Measure | No\_Activity\_Dynamic\_clc |
| One Period Ago (Historical Amount) Forecasting Field | Measure | One\_Period\_Ago\_Historical\_Amount\_RI\_clc |
| Open Leads | Measure | Open\_Leads\_clc |
| Open Opportunities count | Measure | Open\_Opportunities\_count\_clc |
| Open Opportunties count 7 days comparison | Measure | Open\_Opportunties\_count\_7\_days\_comparison\_clc |
| (Sales Insights) Open Pipeline in Last 7 days Forecasting Field | Measure | Open\_Pipeline\_in\_Last\_7\_days\_RI\_clc |
| Opportunity Stage Progress | Measure | Is\_StageProgressed\_RI\_clc |
| (Sales Insights) Percentage Change in Average Deal Size | Measure | Percentage\_Change\_in\_Average\_Deal\_Size\_clc |
| Percentage Change in Commit Forecast Forecasting Field | Measure | Percentage\_Change\_in\_Commit\_Forecast\_RI\_clc |
| Percentage Change in Gap to Quota Forecasting Field | Measure | Percentage\_Change\_in\_Gap\_to\_Quota\_RI\_clc |
| Percentage Change in Team Performance Graph 1 Opportunity | Measure | Percentage\_Change\_in\_Team\_Performance\_Graph\_1\_Opportunity\_clc |
| Percentage Change in Team Performance Graph 1 Forecasting | Measure | Percentage\_Change\_in\_Team\_Performance\_Graph\_1\_clc |
| Percentage Change in Team Performance Graph 2 Opportunity | Measure | Percentage\_Change\_in\_Team\_Performance\_Graph\_2\_Opportunity\_clc |
| Percentage Change in Team Performance Graph 2 Forecasting | Measure | Percentage\_Change\_in\_Team\_Performance\_Graph\_2\_clc |
| Percentage Change in Team Performance Graph 3 Opportunity | Measure | Percentage\_Change\_in\_Team\_Performance\_Graph\_3\_Opportunity\_clc |
| Percentage Change in Team Performance Graph 3 Forecasting | Measure | Percentage\_Change\_in\_Team\_Performance\_Graph\_3\_clc |
| Percentage Change in Team Performance Graph 4 Opportunity | Measure | Percentage\_Change\_in\_Team\_Performance\_Graph\_4\_Opportunity\_clc |
| Percentage Change in Team Performance Graph 4 Forecasting | Measure | Percentage\_Change\_in\_Team\_Performance\_Graph\_4\_clc |
| Percentage Change in Total Amount | Measure | Percentage\_Change\_in\_Total\_Amount\_clc |
| Percentage Change in Total Opportunities | Measure | Percentage\_Change\_in\_Total\_Opportunities\_clc |
| Percentage change in Account Per User | Measure | Percentage\_change\_in\_Account\_Per\_User\_clc |
| Percentage change in Closed Only Forecasting Fields | Measure | Percentage\_change\_in\_Closed\_Only\_RI\_clc |
| Percentage change in Days since last Activity | Measure | Percentage\_change\_in\_Days\_since\_last\_Activity\_clc |
| Percentage in Account Amount Per User | Measure | Percentage\_in\_Account\_Amount\_Per\_User\_clc |
| (Sales Insights) Pipe Coverage Forecasting Field | Measure | Pipe\_Coverage\_RI\_clc |
| (Sales Insights) Pipe Coverage in Last 7 Days Forecasting Field | Measure | Pipe\_Coverage\_in\_Last\_7\_Days\_RI\_clc |
| Potential $ Uplift | Measure | Potential\_Uplift\_clc |
| Probability to Close | Measure | Probability\_to\_Close\_RI\_clc |
| Progression Rate | Measure | Progression\_Rate\_RI\_clc |
| Progression Rate 7 days comparison | Measure | Progression\_Rate\_7\_days\_comparison\_clc |
| Progression Rate\_Forecasting historic | Measure | Progression\_Rate\_RI\_clc\_1 |
| Progression Rate\_Forecasting historic 7 days comparison | Measure | Progression\_Rate\_RI\_clc\_2 |
| Projected Attainment | Measure | Projected\_Attainment\_SW\_clc |
| Push count 7 days comparision | Measure | Push\_count\_7\_days\_comparision\_clc |
| Pushed Amount | Measure | Pushed\_Amount\_clc |
| Pushed Amount 7 days comparision amount | Measure | Pushed\_Amount\_clc\_1 |
| Quota Amount Historical Trend | Measure | Quota\_Amount\_Historical\_Trend\_RI\_clc |
| Quota Attainment Forecasting Field | Measure | Quota\_Attainment\_Forecasting\_Field\_RI\_clc |
| Revenue at Risk | Measure | Revenue\_at\_Risk\_clc |
| Revenue at Risk 7 days comparision | Measure | Revenue\_at\_Risk\_clc\_1 |
| Stalled 7 days comparision | Measure | Stalled\_7\_days\_comparision\_clc |
| Stalled 7 days comparision | Measure | Stalled\_7\_days\_comparision\_clc\_1 |
| Stalled 7 days comparision % | Measure | Stalled\_7\_days\_comparision\_RI\_clc |
| Stalled Amount | Measure | Stalled\_Amount\_clc |
| Stalled Amount | Measure | Stalled\_Amount\_RI\_clc |
| Stalled Amount 7 days before | Measure | Stalled\_Amount\_7\_days\_before\_clc |
| Stalled Amount 7 days before | Measure | Stalled\_Amount\_RI\_clc\_1 |
| Stalled opportunity % | Measure | Stalled\_opportunity\_clc |
| State/Country Toggle | Measure | StateCountry\_Toggle\_RI\_clc |
| Status Text Forecasting Field | Measure | Status\_Text\_RI\_clc |
| Status\_long\_text\_RI\_clc | Measure | Status\_long\_text\_RI\_clc |
| Team Performance Chart Dynamic Widget 1 | Measure | Team\_Performance\_First\_ChartDynamic\_Widget\_RI\_clc |
| Team Performance Chart Dynamic Widget 2 | Measure | Team\_Performance\_Second\_ChartDynamic\_Widget\_RI\_clc |
| Team Performance Chart Dynamic Widget 3 | Measure | Team\_Performance\_Third\_Chartdynamic\_Widget\_RI\_clc |
| Team Performance Chart Dynamic Widget 4 | Measure | Team\_Performance\_Fourth\_ChartDynamic\_Widget\_RI\_clc |
| Team Performance Graph 1 Opportunity (Previous Quarter) | Measure | Team\_Performance\_Graph\_1\_Opportunity\_Previous\_Quarter\_clc |
| Team Performance Graph 1 Forecasting Field | Measure | Team\_Performance\_Graph\_1\_RI\_clc |
| Team Performance Graph 1 (Previous Quarter) | Measure | Team\_Performance\_Graph\_1\_Previous\_Quarter\_clc |
| Team Performance Graph 1 Opportunity | Measure | Team\_Performance\_Graph\_1\_Opportunity\_RI\_clc |
| Team Performance Graph 2 Opportunity (Previous Quarter) | Measure | Team\_Performance\_Graph\_2\_Opportunity\_Previous\_Quarter\_clc |
| Team performance Graph 2 Forecasting Field | Measure | Team\_performance\_Graph\_2\_RI\_clc |
| Team Performance Graph 2 (Previous Quarter) | Measure | Team\_Performance\_Graph\_2\_Previous\_Quarter\_clc |
| Team Performance Graph 2 Opportunity | Measure | Team\_Performance\_Graph\_2\_Opportunity\_RI\_clc |
| Team Performance Graph 3 Opportunity (Previous Quarter) | Measure | Team\_Performance\_Graph\_3\_Opportunity\_Previous\_Quarter\_clc |
| Team Performance Graph 3 Forecasting (Previous Quarter) | Measure | Team\_Performance\_Graph\_3\_Previous\_Quarter\_clc |
| Team Performance Graph 3 Opportunity | Measure | Team\_Performance\_Graph\_3\_Opportunity\_RI\_clc |
| Team Performance Graph 4 Opportunity (Previous Quarter) | Measure | Team\_Performance\_Graph\_4\_Opportunity\_Previous\_Quarter\_clc |
| Team Performance Graph 4 Forecasting (Previous Quarter) | Measure | Team\_Performance\_Graph\_4\_Previous\_Quarter\_clc |
| Team Performance Graph 4 Opportunity | Measure | Team\_Performance\_Graph\_4\_Opportunity\_RI\_clc |
| Team Performance Value 2 Forecasting Field | Measure | Team\_Performance\_Value\_forecasting\_2\_RI\_clc |
| Team Performance Value 1 | Measure | Team\_Performance\_First\_Chart\_RI\_clc |
| Team Performance Value 2 | Measure | Team\_Performance\_Second\_Chart\_RI\_clc |
| Team Performance Value 3 | Measure | Team\_Performance\_Third\_Chart\_RI\_clc |
| Team Performance Value 4 | Measure | Team\_Performance\_Fourth\_Chart\_RI\_clc |
| Team Performance Value Forecasting Field | Measure | Team\_Performance\_Value\_Forecasting\_RI\_clc |
| Team Performance Value forecasting 3 Forecasting Field | Measure | Team\_Performance\_Value\_Forecasting\_3\_RI\_clc |
| Team Performance Value forecasting 4 Forecasting Field | Measure | Team\_Performance\_Value\_Forecasting\_3\_RI\_clc\_1 |
| Team performance Graph 3 Forecasting Field | Measure | Team\_performance\_Graph\_3\_RI\_clc |
| Team performance Graph 4 Forecasting Field | Measure | Team\_performance\_Graph\_3\_RI\_clc\_1 |
| Three period ago (Historical amount) Forecasting Field | Measure | Three\_period\_ago\_Historical\_amount\_RI\_clc |