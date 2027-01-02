---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 302b165d214117e4da2bad2b9a4fce73a5671245ab50980a1f6b8ee0a99d9d38
title: ADP Connector Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/adp/c360-a-adp-objects.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-adp-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 775eebf87184396712f397325e22e9327925cf82990cc491d7c26f4b7e7da792
products:
  - Data 360
---
# ADP Connector Objects

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

## Objects Supported

| Name                                                                                                                                    | Description                                                                                                                                                                                                                                                                                                                                                                           |
| --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [AdditionalRemunerationNameCode](#additionalremunerationnamecode)                                                                       | Additional remuneration name code.                                                                                                                                                                                                                                                                                                                                                    |
| [AssociatePaymentsAllocationsEarningsAndBenefits](#associatepaymentsallocationsearningsandbenefits)                                     | View the associate payment allocation earnings and benefits in the payroll outputs.                                                                                                                                                                                                                                                                                                   |
| [AssociatePaymentsAllocationsEarningSections](#associatepaymentsallocationsearningsections)                                             | View the earning sections for the associate payments allocations in payroll outputs.                                                                                                                                                                                                                                                                                                  |
| [AssociatePaymentsAllocationsNonStatutoryDeductions](#associatepaymentsallocationsnonstatutorydeductions)                               | View the non-statutory deductions for the associate payments allocations in payroll outputs.                                                                                                                                                                                                                                                                                          |
| [AssociatePaymentsAllocationsStatutoryDeductions](#associatepaymentsallocationsstatutorydeductions)                                     | View the statutory deductions for the associate payments allocations in payroll outputs.                                                                                                                                                                                                                                                                                              |
| [AssociatePaymentsSummaryEarningsAndBenefits](#associatepaymentssummaryearningsandbenefits)                                             | View the AssociatePayments Earnings and Benefits in the payroll outputs.                                                                                                                                                                                                                                                                                                              |
| [AssociatePaymentsSummaryEarningsSections](#associatepaymentssummaryearningssections)                                                   | View the associate payments earnings sections items in the payroll outputs.                                                                                                                                                                                                                                                                                                           |
| [AssociatePaymentsSummaryNonStatutoryDeductions](#associatepaymentssummarynonstatutorydeductions)                                       | To view the non statutory deduction for the associate in payroll outputs.                                                                                                                                                                                                                                                                                                             |
| [AssociatePaymentsSummaryPayrollAccumulations](#associatepaymentssummarypayrollaccumulations)                                           | To View the associate payments payroll accumulations in the payroll outputs.                                                                                                                                                                                                                                                                                                          |
| [AssociatePaymentsSummaryStatutoryDeductions](#associatepaymentssummarystatutorydeductions)                                             | View the statutory deduction for the associate in payroll outputs.                                                                                                                                                                                                                                                                                                                    |
| [CostCenters](#costcenters)                                                                                                             | Returns all Cost number codes setup for the client.                                                                                                                                                                                                                                                                                                                                   |
| [DeductionInputCode](#deductioninputcode)                                                                                               | Returns deduction input code.                                                                                                                                                                                                                                                                                                                                                         |
| [EarningInputCode](#earninginputcode)                                                                                                   | Returns earning input code.                                                                                                                                                                                                                                                                                                                                                           |
| [GenerationAffixCode](#generationaffixcode)                                                                                             | Returns legal name generation affix code.                                                                                                                                                                                                                                                                                                                                             |
| [HighestEducationLevelCode](#highesteducationlevelcode)                                                                                 | Returns highest education level code value.                                                                                                                                                                                                                                                                                                                                           |
| [InputAdditionalRemunerations](#inputadditionalremunerations)                                                                           | To create aggregates for WorkersWorkAssignments.AdditionalRemunerations using this as a TEMP table. This table values only last as long as the connection remains open. When the connection to ADP is closed, all tables names started with Input are cleared.                                                                                                                        |
| [InputconfigurationTags](#inputconfigurationtags)                                                                                       | Add configurationTags aggregate for Input_DeductionInputs.DeductionConfigurationTags OR Input_EarningInputs.EarningConfigurationTags OR Input_ReimbursementInputs.ReimbursementConfigurationTags using this as TEMP table. This table values only last as long as the connection remains open. When the connection to ADP is closed, all tables names started with Input are cleared. |
| [InputDeductionInputs](#inputdeductioninputs)                                                                                           | Create aggregates for PayrollRuns.DeductionInputs using this as a TEMP table. This table values only last as long as the connection remains open. When the connection to ADP is closed, all tables names started with Input are cleared.                                                                                                                                              |
| [InputEarningInputs](#inputearninginputs)                                                                                               | Create aggregates for PayrollRuns.EarningInputs using this as a TEMP table. This table values only last as long as the connection remains open. When the connection to ADP is closed, all tables names started with Input are cleared.                                                                                                                                                |
| [InputReimbursementInputs](#inputreimbursementinputs)                                                                                   | Create aggregates for PayrollRuns.ReimbursementInputs using this as a TEMP table. This table values only last as long as the connection remains open. When the connection to ADP is closed, all tables names started with Input are cleared.                                                                                                                                          |
| [JobApplications](#jobapplications)                                                                                                     | Returns a list of job applications.                                                                                                                                                                                                                                                                                                                                                   |
| [JobApplicationsCommunicationLandlines](#jobapplicationscommunicationlandlines)                                                         | Returns a list of job applications communication landlines.                                                                                                                                                                                                                                                                                                                           |
| [JobApplicationsCommunicationMobiles](#jobapplicationscommunicationmobiles)                                                             | Returns a list of job applications communication mobiles.                                                                                                                                                                                                                                                                                                                             |
| [jobRequisitions](#jobrequisitions)                                                                                                     | Returns a list of job requisitions.                                                                                                                                                                                                                                                                                                                                                   |
| [JobRequisitionsOrganizationalUnits](#jobrequisitionsorganizationalunits)                                                               | View the organizational unit entries in Job Requisitions.                                                                                                                                                                                                                                                                                                                             |
| [MaritalStatusCode](#maritalstatuscode)                                                                                                 | Returns marital status codes.                                                                                                                                                                                                                                                                                                                                                         |
| [OnboardingTemplate](#onboardingtemplate)                                                                                               | Returns onboarding template.                                                                                                                                                                                                                                                                                                                                                          |
| [PaidTimeOffBalances](#paidtimeoffbalances)                                                                                             | Returns Paid TimeOff Balances.                                                                                                                                                                                                                                                                                                                                                        |
| [PaidTimeOffRequestEntries](#paidtimeoffrequestentries)                                                                                 | Returns PaidTimeOff Requests.                                                                                                                                                                                                                                                                                                                                                         |
| [PaidTimeOffRequests](#paidtimeoffrequests)                                                                                             | Returns PaidTimeOff Requests.                                                                                                                                                                                                                                                                                                                                                         |
| [PayrollGroup](#payrollgroup)                                                                                                           | Returns payroll group.                                                                                                                                                                                                                                                                                                                                                                |
| [PayrollMemos](#payrollmemos)                                                                                                           | View the payroll memos.                                                                                                                                                                                                                                                                                                                                                               |
| [PayrollRuns](#payrollruns)                                                                                                             | Add and view the payroll runs.                                                                                                                                                                                                                                                                                                                                                        |
| [PersonalContacts](#personalcontacts)                                                                                                   | Personal emergency contacts.                                                                                                                                                                                                                                                                                                                                                          |
| [QualificationAffixCode](#qualificationaffixcode)                                                                                       | Returns work assignement worker type codes.                                                                                                                                                                                                                                                                                                                                           |
| [ReimbursementInputCode](#reimbursementinputcode)                                                                                       | Returns reimbursement input code.                                                                                                                                                                                                                                                                                                                                                     |
| [TeamTimeCards](#teamtimecards)                                                                                                         | View the Team Time Cards.                                                                                                                                                                                                                                                                                                                                                             |
| [TeamTimeCardsAllTeams](#teamtimecardsallteams)                                                                                         | View the Team Time Cards of all teams.                                                                                                                                                                                                                                                                                                                                                |
| [TeamTimeCardsDailyTotals](#teamtimecardsdailytotals)                                                                                   | View the Team Time Cards daily totals aggregate.                                                                                                                                                                                                                                                                                                                                      |
| [TeamTimeCardsDayEntries](#teamtimecardsdayentries)                                                                                     | View the Team Time Cards daily totals aggregate with day entries.                                                                                                                                                                                                                                                                                                                     |
| [TeamTimeCardsHomeLaborAllocations](#teamtimecardshomelaborallocations)                                                                 | View the Team Time Cards period totals aggregate.                                                                                                                                                                                                                                                                                                                                     |
| [TeamTimeCardsPeriodTotals](#teamtimecardsperiodtotals)                                                                                 | View the Team Time Cards period totals aggregate.                                                                                                                                                                                                                                                                                                                                     |
| [TimeCards](#timecards)                                                                                                                 | View the worker Time Cards.                                                                                                                                                                                                                                                                                                                                                           |
| [TimeCardsAllActiveWorkers](#timecardsallactiveworkers)                                                                                 | View the Time Cards of all active workers.                                                                                                                                                                                                                                                                                                                                            |
| [TimeCardsDailyTotals](#timecardsdailytotals)                                                                                           | View the worker Time Cards daily totals aggregate.                                                                                                                                                                                                                                                                                                                                    |
| [TimeCardsPeriodTotals](#timecardsperiodtotals)                                                                                         | View the worker Time Cards period totals aggregate.                                                                                                                                                                                                                                                                                                                                   |
| [WageLawCoverageCode](#wagelawcoveragecode)                                                                                             | Returns wage law coverage codes.                                                                                                                                                                                                                                                                                                                                                      |
| [WorkAssignmentCustomHistoryCustomGroupAmountFields](#workassignmentcustomhistorycustomgroupamountfields)                               | Work assignment CustomGroup amount.                                                                                                                                                                                                                                                                                                                                                   |
| [WorkAssignmentCustomHistoryCustomGroupCodeFields](#workassignmentcustomhistorycustomgroupcodefields)                                   | Work assignment CustomGroup code.                                                                                                                                                                                                                                                                                                                                                     |
| [WorkAssignmentCustomHistoryCustomGroupDateFields](#workassignmentcustomhistorycustomgroupdatefields)                                   | Work assignment CustomGroup date.                                                                                                                                                                                                                                                                                                                                                     |
| [WorkAssignmentCustomHistoryCustomGroupDateTimeFields](#workassignmentcustomhistorycustomgroupdatetimefields)                           | Work assignment CustomGroup date time.                                                                                                                                                                                                                                                                                                                                                |
| [WorkAssignmentCustomHistoryCustomGroupIndicatorFields](#workassignmentcustomhistorycustomgroupindicatorfields)                         | Work assignment CustomGroup indicator.                                                                                                                                                                                                                                                                                                                                                |
| [WorkAssignmentCustomHistoryCustomGroupLinks](#workassignmentcustomhistorycustomgrouplinks)                                             | Work assignment CustomGroup links.                                                                                                                                                                                                                                                                                                                                                    |
| [WorkAssignmentCustomHistoryCustomGroupNumberFields](#workassignmentcustomhistorycustomgroupnumberfields)                               | Work assignment CustomGroup number.                                                                                                                                                                                                                                                                                                                                                   |
| [WorkAssignmentCustomHistoryCustomGroupPercentFields](#workassignmentcustomhistorycustomgrouppercentfields)                             | Work assignment CustomGroup percent.                                                                                                                                                                                                                                                                                                                                                  |
| [WorkAssignmentCustomHistoryCustomGroupStringFields](#workassignmentcustomhistorycustomgroupstringfields)                               | Work assignment CustomGroup string.                                                                                                                                                                                                                                                                                                                                                   |
| [WorkAssignmentCustomHistoryCustomGroupTelephoneFields](#workassignmentcustomhistorycustomgrouptelephonefields)                         | Work assignment CustomGroup telephone.                                                                                                                                                                                                                                                                                                                                                |
| [WorkAssignmentHistory](#workassignmenthistory)                                                                                         | Work assignment history.                                                                                                                                                                                                                                                                                                                                                              |
| [WorkAssignmentHistoryAdditionalRemunerations](#workassignmenthistoryadditionalremunerations)                                           | Work assignment additionsla remunerations history.                                                                                                                                                                                                                                                                                                                                    |
| [WorkAssignmentHistoryAssignedOrganizationalUnits](#workassignmenthistoryassignedorganizationalunits)                                   | Work assignment organization units history.                                                                                                                                                                                                                                                                                                                                           |
| [WorkAssignmentHistoryAssignedWorkLocations](#workassignmenthistoryassignedworklocations)                                               | Work assignment Assigned locations history.                                                                                                                                                                                                                                                                                                                                           |
| [WorkAssignmentHistoryCommunicationsEmails](#workassignmenthistorycommunicationsemails)                                                 | Work assignment communication history mail.                                                                                                                                                                                                                                                                                                                                           |
| [WorkAssignmentHistoryCommunicationsFaxes](#workassignmenthistorycommunicationsfaxes)                                                   | Work assignment communication Fax History.                                                                                                                                                                                                                                                                                                                                            |
| [WorkAssignmentHistoryCommunicationsInstantMessages](#workassignmenthistorycommunicationsinstantmessages)                               | Work assignment communication message History.                                                                                                                                                                                                                                                                                                                                        |
| [WorkAssignmentHistoryCommunicationsInternetAddresses](#workassignmenthistorycommunicationsinternetaddresses)                           | Work assignment communication Internet address History.                                                                                                                                                                                                                                                                                                                               |
| [WorkAssignmentHistoryCommunicationsLandlines](#workassignmenthistorycommunicationslandlines)                                           | Work assignment communication landline history.                                                                                                                                                                                                                                                                                                                                       |
| [WorkAssignmentHistoryCommunicationsMobiles](#workassignmenthistorycommunicationsmobiles)                                               | Work assignment communication mobile History.                                                                                                                                                                                                                                                                                                                                         |
| [WorkAssignmentHistoryCommunicationsPagers](#workassignmenthistorycommunicationspagers)                                                 | Work assignment communication Pager History.                                                                                                                                                                                                                                                                                                                                          |
| [WorkAssignmentHistoryCommunicationsSocialNetworks](#workassignmenthistorycommunicationssocialnetworks)                                 | Work assignment communication social network history.                                                                                                                                                                                                                                                                                                                                 |
| [WorkAssignmentHistoryHomeOrganizationalUnits](#workassignmenthistoryhomeorganizationalunits)                                           | Work assignment Home organization history.                                                                                                                                                                                                                                                                                                                                            |
| [WorkAssignmentHistoryIndustryClassifications](#workassignmenthistoryindustryclassifications)                                           | Work assignment industry classification history.                                                                                                                                                                                                                                                                                                                                      |
| [WorkAssignmentHistoryOccupationalClassifications](#workassignmenthistoryoccupationalclassifications)                                   | Work assignment occupational classification history.                                                                                                                                                                                                                                                                                                                                  |
| [WorkAssignmentHistoryReport](#workassignmenthistoryreport)                                                                             | Work assignment Report.                                                                                                                                                                                                                                                                                                                                                               |
| [WorkAssignmentHistoryWorkerGroups](#workassignmenthistoryworkergroups)                                                                 | Work assignment group history.                                                                                                                                                                                                                                                                                                                                                        |
| [WorkerDemographics](#workerdemographics)                                                                                               | Returns a list of demographics for each worker in the organization.                                                                                                                                                                                                                                                                                                                   |
| [Workers](#workers)                                                                                                                     | Returns workers details.                                                                                                                                                                                                                                                                                                                                                              |
| [WorkersBusinessCommunicationEmails](#workersbusinesscommunicationemails)                                                               | Returns workers business communication emails.                                                                                                                                                                                                                                                                                                                                        |
| [WorkersBusinessCommunicationFaxes](#workersbusinesscommunicationfaxes)                                                                 | Returns workers business communication faxes.                                                                                                                                                                                                                                                                                                                                         |
| [WorkersBusinessCommunicationLandlines](#workersbusinesscommunicationlandlines)                                                         | Returns workers business communication landlines.                                                                                                                                                                                                                                                                                                                                     |
| [WorkersBusinessCommunicationMobiles](#workersbusinesscommunicationmobiles)                                                             | Returns workers business communication mobiles.                                                                                                                                                                                                                                                                                                                                       |
| [WorkersBusinessCommunicationPagers](#workersbusinesscommunicationpagers)                                                               | Returns workers business communication pagers.                                                                                                                                                                                                                                                                                                                                        |
| [WorkersPersonBirthNamePreferredSalutations](#workerspersonbirthnamepreferredsalutations)                                               | Returns workers person birth name preferred salutations.                                                                                                                                                                                                                                                                                                                              |
| [WorkersPersonBirthNameTitleAffixCodes](#workerspersonbirthnametitleaffixcodes)                                                         | Returns workers person birth name title affix codes.                                                                                                                                                                                                                                                                                                                                  |
| [WorkersPersonBirthNameTitlePrefixCodes](#workerspersonbirthnametitleprefixcodes)                                                       | Returns workers person birth name title prefix codes.                                                                                                                                                                                                                                                                                                                                 |
| [WorkersPersonCommunicationEmails](#workerspersoncommunicationemails)                                                                   | Returns workers person communication emails.                                                                                                                                                                                                                                                                                                                                          |
| [WorkersPersonCommunicationFaxes](#workerspersoncommunicationfaxes)                                                                     | Returns workers person communication faxes.                                                                                                                                                                                                                                                                                                                                           |
| [WorkersPersonCommunicationLandlines](#workerspersoncommunicationlandlines)                                                             | Returns workers person communication landlines.                                                                                                                                                                                                                                                                                                                                       |
| [WorkersPersonCommunicationMobiles](#workerspersoncommunicationmobiles)                                                                 | Returns workers person communication mobiles.                                                                                                                                                                                                                                                                                                                                         |
| [WorkersPersonCommunicationPagers](#workerspersoncommunicationpagers)                                                                   | Returns workers person communication pagers.                                                                                                                                                                                                                                                                                                                                          |
| [WorkersPersonGovernmentIDs](#workerspersongovernmentids)                                                                               | Returns workers person government IDs.                                                                                                                                                                                                                                                                                                                                                |
| [WorkersPersonLegalNamePreferredSalutations](#workerspersonlegalnamepreferredsalutations)                                               | Returns workers person legal name preferred salutations.                                                                                                                                                                                                                                                                                                                              |
| [WorkersPersonLegalNameTitleAffixCodes](#workerspersonlegalnametitleaffixcodes)                                                         | Returns workers person legal name title affix codes.                                                                                                                                                                                                                                                                                                                                  |
| [WorkersPersonLegalNameTitlePrefixCodes](#workerspersonlegalnametitleprefixcodes)                                                       | Returns workers person legal name title prefix codes.                                                                                                                                                                                                                                                                                                                                 |
| [WorkersPersonMilitaryClassificationCodes](#workerspersonmilitaryclassificationcodes)                                                   | Returns workers person military classification codes.                                                                                                                                                                                                                                                                                                                                 |
| [WorkersPhotoLinks](#workersphotolinks)                                                                                                 | Returns workers photo links.                                                                                                                                                                                                                                                                                                                                                          |
| [WorkersPhotos](#workersphotos)                                                                                                         | Returns workers photos.                                                                                                                                                                                                                                                                                                                                                               |
| [WorkersWorkAssignmentReportsTo](#workersworkassignmentreportsto)                                                                       | Returns workers work assignment ReportsTo.                                                                                                                                                                                                                                                                                                                                            |
| [WorkersWorkAssignments](#workersworkassignments)                                                                                       | Returns workers details.                                                                                                                                                                                                                                                                                                                                                              |
| [WorkersWorkAssignmentsAssignedOrganizationalUnits](#workersworkassignmentsassignedorganizationalunits)                                 | Returns workers work assignments assigned organizational units.                                                                                                                                                                                                                                                                                                                       |
| [WorkersWorkAssignmentsAssignedWorkLocations](#workersworkassignmentsassignedworklocations)                                             | Returns workers work assignments assigned work locations.                                                                                                                                                                                                                                                                                                                             |
| [WorkersWorkAssignmentsAssignedWorkLocationsCommunicationEmails](#workersworkassignmentsassignedworklocationscommunicationemails)       | Returns workers work assignments assigned work locations communication emails.                                                                                                                                                                                                                                                                                                        |
| [WorkersWorkAssignmentsAssignedWorkLocationsCommunicationFaxes](#workersworkassignmentsassignedworklocationscommunicationfaxes)         | Returns workers work assignments assigned work locations communication faxes.                                                                                                                                                                                                                                                                                                         |
| [WorkersWorkAssignmentsAssignedWorkLocationsCommunicationLandlines](#workersworkassignmentsassignedworklocationscommunicationlandlines) | Returns workers work assignments assigned work locations communication landlines.                                                                                                                                                                                                                                                                                                     |
| [WorkersWorkAssignmentsAssignedWorkLocationsCommunicationMobiles](#workersworkassignmentsassignedworklocationscommunicationmobiles)     | Returns workers work assignments assigned work locations communication mobiles.                                                                                                                                                                                                                                                                                                       |
| [WorkersWorkAssignmentsAssignedWorkLocationsCommunicationPagers](#workersworkassignmentsassignedworklocationscommunicationpagers)       | Returns workers work assignments assigned work locations communication pagers.                                                                                                                                                                                                                                                                                                        |
| [WorkersWorkAssignmentsHomeOrganizationalUnits](#workersworkassignmentshomeorganizationalunits)                                         | Returns workers work assignments home organizational units.                                                                                                                                                                                                                                                                                                                           |
| [WorkersWorkAssignmentsHomeWorkLocationCommunicationEmails](#workersworkassignmentshomeworklocationcommunicationemails)                 | Returns workers work assignments home work location communication emails.                                                                                                                                                                                                                                                                                                             |
| [WorkersWorkAssignmentsHomeWorkLocationCommunicationFaxes](#workersworkassignmentshomeworklocationcommunicationfaxes)                   | Returns workers work assignments home work location communication faxes.                                                                                                                                                                                                                                                                                                              |
| [WorkersWorkAssignmentsHomeWorkLocationCommunicationLandlines](#workersworkassignmentshomeworklocationcommunicationlandlines)           | Returns workers work assignments home work location communication landlines.                                                                                                                                                                                                                                                                                                          |
| [WorkersWorkAssignmentsHomeWorkLocationCommunicationMobiles](#workersworkassignmentshomeworklocationcommunicationmobiles)               | Returns workers work assignments home work location communication mobiles.                                                                                                                                                                                                                                                                                                            |
| [WorkersWorkAssignmentsHomeWorkLocationCommunicationPagers](#workersworkassignmentshomeworklocationcommunicationpagers)                 | Returns workers work assignments home work location communication pagers.                                                                                                                                                                                                                                                                                                             |
| [WorkersWorkAssignmentsIndustryClassifications](#workersworkassignmentsindustryclassifications)                                         | Returns workers work assignments industry classifications.                                                                                                                                                                                                                                                                                                                            |
| [WorkersWorkAssignmentsLinks](#workersworkassignmentslinks)                                                                             | Returns workers work assignments links.                                                                                                                                                                                                                                                                                                                                               |
| [WorkersWorkAssignmentsOccupationalClassifications](#workersworkassignmentsoccupationalclassifications)                                 | Returns workers work assignments occupational classifications.                                                                                                                                                                                                                                                                                                                        |
| [WorkersWorkAssignmentsWorkerGroups](#workersworkassignmentsworkergroups)                                                               | Work assignments worker groups.                                                                                                                                                                                                                                                                                                                                                       |
| [WorkerTypeCode](#workertypecode)                                                                                                       | Work assignment worker type codes.                                                                                                                                                                                                                                                                                                                                                    |
| [WorkSchedules](#workschedules)                                                                                                         | View the Work Schedules.                                                                                                                                                                                                                                                                                                                                                              |
| [WorkSchedulesEntries](#workschedulesentries)                                                                                           | View the schedule days entries in Work Schedules.                                                                                                                                                                                                                                                                                                                                     |

## AdditionalRemunerationNameCode

| Name      | Type   | ReadOnly | References | FilterOnly | Description |
| --------- | ------ | -------- | ---------- | ---------- | ----------- |
| CodeValue | String | True     |            | No         |             |
| ShortName | String | True     |            | No         |             |

[Return to Top](#objects-supported)

## AssociatePaymentsAllocationsEarningsAndBenefits

| Name         | Type   | ReadOnly | References                         | FilterOnly | Description                                                |
| ------------ | ------ | -------- | ---------------------------------- | ---------- | ---------------------------------------------------------- |
| ItemID       | String | True     | [PayrollRuns.ItemID](#payrollruns) | No         | The unique identifier of a instance within the collection. |
| AssociateOID | String | True     |                                    | No         |                                                            |
| payments     | String | True     |                                    | No         |                                                            |

[Return to Top](#objects-supported)

## AssociatePaymentsAllocationsEarningSections

| Name                                    | Type   | ReadOnly | References                         | FilterOnly | Description                                                |
| --------------------------------------- | ------ | -------- | ---------------------------------- | ---------- | ---------------------------------------------------------- |
| ItemID                                  | String | True     | [PayrollRuns.ItemID](#payrollruns) | No         | The unique identifier of a instance within the collection. |
| AssociateOID                            | String | True     |                                    | No         |                                                            |
| ConfigurationTags                       | String | True     |                                    | No         |                                                            |
| EarningAmountValue                      | Double | True     |                                    | No         |                                                            |
| EarningClassificationCodeValue          | String | True     |                                    | No         |                                                            |
| EarningClassificationCodeShortName      | String | True     |                                    | No         |                                                            |
| EarningIDDescription                    | String | True     |                                    | No         |                                                            |
| EarningIDValue                          | String | True     |                                    | No         |                                                            |
| PayRateBaseUnitCodeValue                | String | True     |                                    | No         |                                                            |
| PayRateBaseUnitCodeShortName            | String | True     |                                    | No         |                                                            |
| PayRateValue                            | Double | True     |                                    | No         |                                                            |
| TimeWorkedQuantityValue                 | Double | True     |                                    | No         |                                                            |
| TimeWorkedQuantityunitTimeCodeValue     | String | True     |                                    | No         |                                                            |
| TimeWorkedQuantityUnitTimeCodeShortName | String | True     |                                    | No         |                                                            |
| DepartmentId                            | String | True     |                                    | No         |                                                            |

[Return to Top](#objects-supported)

## AssociatePaymentsAllocationsNonStatutoryDeductions

| Name                               | Type   | ReadOnly | References                         | FilterOnly | Description                                                |
| ---------------------------------- | ------ | -------- | ---------------------------------- | ---------- | ---------------------------------------------------------- |
| ItemID                             | String | True     | [PayrollRuns.ItemID](#payrollruns) | No         | The unique identifier of a instance within the collection. |
| AssociateOID                       | String | True     |                                    | No         | .                                                          |
| SectionName                        | String | True     |                                    | No         |                                                            |
| SectionCategory                    | String | True     |                                    | No         |                                                            |
| AssociateDeductionTakenAmountValue | Double | True     |                                    | No         |                                                            |
| DeductionIDDescription             | String | True     |                                    | No         |                                                            |
| DeductionIDValue                   | String | True     |                                    | No         |                                                            |
| DepartmentId                       | String | True     |                                    | No         |                                                            |

[Return to Top](#objects-supported)

## AssociatePaymentsAllocationsStatutoryDeductions

| Name                                                | Type    | ReadOnly | References                         | FilterOnly | Description                                                |
| --------------------------------------------------- | ------- | -------- | ---------------------------------- | ---------- | ---------------------------------------------------------- |
| ItemID                                              | String  | True     | [PayrollRuns.ItemID](#payrollruns) | No         | The unique identifier of a instance within the collection. |
| AssociateOID                                        | String  | True     |                                    | No         |                                                            |
| SectionName                                         | String  | True     |                                    | No         |                                                            |
| SectionCategory                                     | String  | True     |                                    | No         |                                                            |
| AssociateDeductionTakenAmountValue                  | Double  | True     |                                    | No         |                                                            |
| AssociateTaxableAmountValue                         | Double  | True     |                                    | No         |                                                            |
| ConfigurationTags                                   | String  | True     |                                    | No         |                                                            |
| EmployerPaidAmountValue                             | Double  | True     |                                    | No         |                                                            |
| EmployerTaxableAmountValue                          | Double  | True     |                                    | No         |                                                            |
| StatutoryDeductionTypeCodeValue                     | String  | True     |                                    | No         |                                                            |
| StatutoryDeductionTypeCodeShortName                 | String  | True     |                                    | No         |                                                            |
| StatutoryJurisdictionAdministrativeLevel1.codeValue | String  | True     |                                    | No         |                                                            |
| StatutoryJurisdictionWorkedInIndicator              | Boolean | True     |                                    | No         |                                                            |
| DepartmentId                                        | String  | True     |                                    | No         |                                                            |

[Return to Top](#objects-supported)

## AssociatePaymentsSummaryEarningsAndBenefits

| Name         | Type   | ReadOnly | References                         | FilterOnly | Description                                                |
| ------------ | ------ | -------- | ---------------------------------- | ---------- | ---------------------------------------------------------- |
| ItemID       | String | True     | [PayrollRuns.ItemID](#payrollruns) | No         | The unique identifier of a instance within the collection. |
| AssociateOID | String | True     |                                    | No         |                                                            |
| Payments     | String | True     |                                    | No         |                                                            |

[Return to Top](#objects-supported)

## AssociatePaymentsSummaryEarningsSections

| Name                                | Type   | ReadOnly | References                         | FilterOnly | Description                                                |
| ----------------------------------- | ------ | -------- | ---------------------------------- | ---------- | ---------------------------------------------------------- |
| ItemID                              | String | True     | [PayrollRuns.ItemID](#payrollruns) | No         | The unique identifier of a instance within the collection. |
| AssociateOID                        | String | True     |                                    | No         |                                                            |
| ConfigurationTags                   | String | True     |                                    | No         |                                                            |
| EarningAmountValue                  | Double | True     |                                    | No         |                                                            |
| EarningClassificationCodeValue      | String | True     |                                    | No         |                                                            |
| EarningClassificationCodeShortName  | String | True     |                                    | No         |                                                            |
| EarningIDDescription                | String | True     |                                    | No         |                                                            |
| EarningIDValue                      | String | True     |                                    | No         |                                                            |
| PayRateBaseUnitCodeValue            | String | True     |                                    | No         |                                                            |
| PayRateBaseUnitCodeShortName        | String | True     |                                    | No         |                                                            |
| PayRateRateValue                    | Double | True     |                                    | No         |                                                            |
| PayrollAccumulations                | String | True     |                                    | No         |                                                            |
| TimeWorkedQuantityValue             | Double | True     |                                    | No         |                                                            |
| TimeWorkedQuantityUnitTimeCodeValue | String | True     |                                    | No         |                                                            |
| TimeWorkedQuantityUnitTimeCodeName  | String | True     |                                    | No         |                                                            |
| DepartmentId                        | String | True     |                                    | No         |                                                            |

[Return to Top](#objects-supported)

## AssociatePaymentsSummaryNonStatutoryDeductions

| Name                               | Type   | ReadOnly | References                         | FilterOnly | Description                                               |
| ---------------------------------- | ------ | -------- | ---------------------------------- | ---------- | --------------------------------------------------------- |
| ItemID                             | String | True     | [PayrollRuns.ItemID](#payrollruns) | No         | The unique identifier of a instance within the collection |
| AssociateOID                       | String | True     |                                    | No         |                                                           |
| SectionName                        | String | True     |                                    | No         |                                                           |
| SectionCategory                    | String | True     |                                    | No         |                                                           |
| AssociateDeductionAmountValue      | Double | True     |                                    | No         |                                                           |
| AssociateDeductionTakenAmountValue | Double | True     |                                    | No         |                                                           |
| DeductionIDDescription             | String | True     |                                    | No         |                                                           |
| DeductionIDValue                   | String | True     |                                    | No         |                                                           |
| PayrollAccumulations               | String | True     |                                    | No         |                                                           |
| DepartmentId                       | String | True     |                                    | No         |                                                           |

[Return to Top](#objects-supported)

## AssociatePaymentsSummaryPayrollAccumulations

| Name                                               | Type   | ReadOnly | References                         | FilterOnly | Description                                                |
| -------------------------------------------------- | ------ | -------- | ---------------------------------- | ---------- | ---------------------------------------------------------- |
| ItemID                                             | String | True     | [PayrollRuns.ItemID](#payrollruns) | No         | The unique identifier of a instance within the collection. |
| AssociateOID                                       | String | True     |                                    | No         |                                                            |
| AccumulatedAmountValue                             | Double | True     |                                    | No         |                                                            |
| AccumulatedTimeWorkedQuantityValue                 | Double | True     |                                    | No         |                                                            |
| AccumulatedTimeWorkedQuantityUnitTimeCodeValue     | String | True     |                                    | No         |                                                            |
| AccumulatedTimeWorkedQuantityUnitTimeCodeShortName | String | True     |                                    | No         |                                                            |
| AccumulatorCodeValue                               | String | True     |                                    | No         |                                                            |
| AccumulatorCodeLongName                            | String | True     |                                    | No         |                                                            |
| AccumulatorCodeShortName                           | String | True     |                                    | No         |                                                            |
| AccumulatorDescription                             | String | True     |                                    | No         |                                                            |
| AccumulatorTimeUnitCodeValue                       | String | True     |                                    | No         |                                                            |
| AccumulatorTimeUnitCodeShortName                   | String | True     |                                    | No         |                                                            |
| DepartmentId                                       | String | True     |                                    | No         |                                                            |

[Return to Top](#objects-supported)

## AssociatePaymentsSummaryStatutoryDeductions

| Name                                               | Type    | ReadOnly | References                         | FilterOnly | Description                                                |
| -------------------------------------------------- | ------- | -------- | ---------------------------------- | ---------- | ---------------------------------------------------------- |
| ItemID                                             | String  | True     | [PayrollRuns.ItemID](#payrollruns) | No         | The unique identifier of a instance within the collection. |
| AssociateOID                                       | String  | True     |                                    | No         |                                                            |
| SectionCategory                                    | String  | True     |                                    | No         |                                                            |
| SectionName                                        | String  | True     |                                    | No         |                                                            |
| AssociateDeductionAmountValue                      | Double  | True     |                                    | No         |                                                            |
| AssociateDeductionTakenAmountValue                 | Double  | True     |                                    | No         |                                                            |
| AssociateTaxableAmountValue                        | Double  | True     |                                    | No         |                                                            |
| ConfigurationTags                                  | String  | True     |                                    | No         |                                                            |
| EmployerPaidAmountValue                            | Double  | True     |                                    | No         |                                                            |
| EmployerTaxableAmountValue                         | Double  | True     |                                    | No         |                                                            |
| PayrollAccumulations                               | String  | True     |                                    | No         |                                                            |
| StatutoryDeductionTypeCodeValue                    | String  | True     |                                    | No         |                                                            |
| StatutoryDeductionTypeCodeASortName                | String  | True     |                                    | No         |                                                            |
| StatutoryJurisdictionAdministrativeLevel1CodeValue | String  | True     |                                    | No         |                                                            |
| StatutoryJurisdictionWorkedInIndicator             | Boolean | True     |                                    | No         |                                                            |
| DepartmentId                                       | String  | True     |                                    | No         |                                                            |

[Return to Top](#objects-supported)

## CostCenters

| Name        | Type    | ReadOnly | References | FilterOnly | Description                                    |
| ----------- | ------- | -------- | ---------- | ---------- | ---------------------------------------------- |
| Code        | String  | True     |            | No         | Code for the Cost Center.                      |
| Description | String  | True     |            | No         | Description for the Cost Center.               |
| CompanyCode | String  | True     |            | No         | Payroll Group Code.                            |
| Active      | Boolean | True     |            | No         | It indicate if the department is still in use. |

[Return to Top](#objects-supported)

## DeductionInputCode

| Name        | Type   | ReadOnly | References | FilterOnly | Description |
| ----------- | ------ | -------- | ---------- | ---------- | ----------- |
| CodeValue   | String | True     |            | No         |             |
| ShortName   | String | True     |            | No         |             |
| Description | String | True     |            | No         |             |

[Return to Top](#objects-supported)

## EarningInputCode

| Name        | Type   | ReadOnly | References | FilterOnly | Description |
| ----------- | ------ | -------- | ---------- | ---------- | ----------- |
| CodeValue   | String | True     |            | No         |             |
| ShortName   | String | True     |            | No         |             |
| LongName    | String | True     |            | No         |             |
| Description | String | True     |            | No         |             |

[Return to Top](#objects-supported)

## GenerationAffixCode

| Name      | Type   | ReadOnly | References | FilterOnly | Description |
| --------- | ------ | -------- | ---------- | ---------- | ----------- |
| CodeValue | String | True     |            | No         |             |
| ShortName | String | True     |            | No         |             |

[Return to Top](#objects-supported)

## HighestEducationLevelCode

| Name      | Type   | ReadOnly | References | FilterOnly | Description |
| --------- | ------ | -------- | ---------- | ---------- | ----------- |
| CodeValue | String | True     |            | No         |             |
| ShortName | String | True     |            | No         |             |

[Return to Top](#objects-supported)

## InputAdditionalRemunerations

| Name                     | Type    | ReadOnly | References                                                                  | FilterOnly | Description |
| ------------------------ | ------- | -------- | --------------------------------------------------------------------------- | ---------- | ----------- |
| RemunerationTypeCode     | String  | True     |                                                                             | No         |             |
| RemunerationTypeCodeName | String  | True     |                                                                             | No         |             |
| RemunerationRate         | Decimal | True     |                                                                             | No         |             |
| RemunerationCurrencyCode | String  | True     |                                                                             | No         |             |
| effectiveDate            | Date    | True     |                                                                             | No         |             |
| NameCode                 | String  | True     | [AdditionalRemunerationNameCode.CodeValue](#additionalremunerationnamecode) | No         |             |
| InactiveIndicator        | Boolean | True     |                                                                             | No         |             |

[Return to Top](#objects-supported)

## InputconfigurationTags

| Name            | Type    | ReadOnly | References | FilterOnly | Description                                  |
| --------------- | ------- | -------- | ---------- | ---------- | -------------------------------------------- |
| TagCode         | String  | True     |            | No         |                                              |
| TagDataType     | String  | True     |            | No         |                                              |
| TagValues       | String  | True     |            | No         | Add comma separeted values with double quote |
| ReferenceNumber | Integer | True     |            | No         | Configuration tag reference number           |

[Return to Top](#objects-supported)

## InputDeductionInputs

| Name                        | Type    | ReadOnly | References                                          | FilterOnly | Description                         |
| --------------------------- | ------- | -------- | --------------------------------------------------- | ---------- | ----------------------------------- |
| AssociateOID                | String  | True     |                                                     | No         |                                     |
| PayrollGroupCode            | String  | True     |                                                     | No         |                                     |
| DeductionCodeValue          | String  | True     | [DeductionInputCode.CodeValue](#deductioninputcode) | No         |                                     |
| DeductionRateValue          | Decimal | True     |                                                     | No         |                                     |
| DeductionAmountcurrencyCode | String  | True     |                                                     | No         |                                     |
| DeductionBaseUnitCodeValue  | String  | True     |                                                     | No         |                                     |
| DeductionConfigurationTags  | String  | True     |                                                     | No         |                                     |
| ReferenceNumber             | Integer | True     |                                                     | No         | Configuration tag reference number. |

[Return to Top](#objects-supported)

## InputEarningInputs

| Name                     | Type    | ReadOnly | References                                      | FilterOnly | Description                        |
| ------------------------ | ------- | -------- | ----------------------------------------------- | ---------- | ---------------------------------- |
| AssociateOID             | String  | True     |                                                 | No         |                                    |
| PayrollGroupCode         | String  | True     |                                                 | No         |                                    |
| EarningCodeValue         | String  | True     | [EarningInputCode.CodeValue](#earninginputcode) | No         |                                    |
| RateValue                | Decimal | True     |                                                 | No         |                                    |
| RatecurrencyCode         | String  | True     |                                                 | No         |                                    |
| NumberOfHours            | String  | True     |                                                 | No         |                                    |
| EarningsAmountValue      | Decimal | True     |                                                 | No         |                                    |
| EarningsCurrencyCode     | String  | True     |                                                 | No         |                                    |
| EarningConfigurationTags | String  | True     |                                                 | No         |                                    |
| ReferenceNumber          | Integer | True     |                                                 | No         | Configuration tag reference number |

[Return to Top](#objects-supported)

## InputReimbursementInputs

| Name                            | Type    | ReadOnly | References                                                  | FilterOnly | Description                        |
| ------------------------------- | ------- | -------- | ----------------------------------------------------------- | ---------- | ---------------------------------- |
| AssociateOID                    | String  | True     |                                                             | No         |                                    |
| PayrollGroupCode                | String  | True     |                                                             | No         |                                    |
| ReimbursementCodeValue          | String  | True     | [ReimbursementInputCode.CodeValue](#reimbursementinputcode) | No         |                                    |
| ReimbursementAmountValue        | Decimal | True     |                                                             | No         |                                    |
| ReimbursementAmountCurrencyCode | String  | True     |                                                             | No         |                                    |
| ReimbursementConfigurationTags  | String  | True     |                                                             | No         |                                    |
| ReferenceNumber                 | Integer | True     |                                                             | No         | Configuration tag reference number |

[Return to Top](#objects-supported)

## JobApplications

| Name                                 | Type    | ReadOnly | References | FilterOnly | Description |
| ------------------------------------ | ------- | -------- | ---------- | ---------- | ----------- |
| ItemID                               | String  | True     |            | No         |             |
| RequisitionID                        | String  | True     |            | No         |             |
| RequisitionTitle                     | String  | True     |            | No         |             |
| ClientRequisitionID                  | String  | True     |            | No         |             |
| InternalIndicator                    | Boolean | True     |            | No         |             |
| ExternalIndicator                    | Boolean | True     |            | No         |             |
| HiringManagerID                      | String  | True     |            | No         |             |
| HiringManagerWorkerID                | String  | True     |            | No         |             |
| HiringManagerGivenName               | String  | True     |            | No         |             |
| HiringManagerFamilyName              | String  | True     |            | No         |             |
| HiringManagerFormattedName           | String  | True     |            | No         |             |
| ApplicationEffectiveDate             | Date    | True     |            | No         |             |
| ApplicationShortName                 | String  | True     |            | No         |             |
| ApplicationCode                      | String  | True     |            | No         |             |
| ApplicationPostingChannelID          | String  | True     |            | No         |             |
| ApplicationPostingChannelCode        | String  | True     |            | No         |             |
| ApplicationPostingChannelShortName   | String  | True     |            | No         |             |
| ApplicationSubmittedByAssociateOID   | String  | True     |            | No         |             |
| ApplicationSubmittedByGivenName      | String  | True     |            | No         |             |
| ApplicationSubmittedByFamilyName     | String  | True     |            | No         |             |
| ApplicationSubmittedDate             | Date    | True     |            | No         |             |
| ApplicantID                          | String  | True     |            | No         |             |
| ApplicantInternalIndicator           | Boolean | True     |            | No         |             |
| ApplicantWotcScreeningShortName      | String  | True     |            | No         |             |
| ApplicantWotcScreeningLongName       | String  | True     |            | No         |             |
| ApplicantWotcScreeningCode           | String  | True     |            | No         |             |
| ApplicantBackgroundScreeningLongName | String  | True     |            | No         |             |
| ApplicantBackgroundScreeningCode     | String  | True     |            | No         |             |
| ApplicantCountryCode                 | String  | True     |            | No         |             |
| ApplicantCityName                    | String  | True     |            | No         |             |
| ApplicantCountrySubdivisionType      | String  | True     |            | No         |             |
| ApplicantCountrySubdivisionShortName | String  | True     |            | No         |             |
| ApplicantCountrySubdivisionCode      | String  | True     |            | No         |             |
| ApplicantAddressLine1                | String  | True     |            | No         |             |
| ApplicantPostalCode                  | String  | True     |            | No         |             |
| CommunicationLandlines               | String  | True     |            | No         |             |
| CommunicationMobiles                 | String  | True     |            | No         |             |
| ApplicantGivenName                   | String  | True     |            | No         |             |
| ApplicantFamilyName                  | String  | True     |            | No         |             |
| ApplicantFormattedName               | String  | True     |            | No         |             |
| AppliedLocationItemID                | String  | True     |            | No         |             |
| AppliedLocationCode                  | String  | True     |            | No         |             |
| AppliedLocationShortName             | String  | True     |            | No         |             |

[Return to Top](#objects-supported)

## JobApplicationsCommunicationLandlines

| Name            | Type   | ReadOnly | References | FilterOnly | Description |
| --------------- | ------ | -------- | ---------- | ---------- | ----------- |
| ApplicantID     | String | True     |            | No         |             |
| ItemID          | String | True     |            | No         |             |
| AreaDialing     | String | True     |            | No         |             |
| CountryDialing  | String | True     |            | No         |             |
| DialNumber      | String | True     |            | No         |             |
| FormattedNumber | String | True     |            | No         |             |
| NameCodeValue   | String | True     |            | No         |             |

[Return to Top](#objects-supported)

## JobApplicationsCommunicationMobiles

| Name            | Type   | ReadOnly | References | FilterOnly | Description |
| --------------- | ------ | -------- | ---------- | ---------- | ----------- |
| ApplicantID     | String | True     |            | No         |             |
| ItemID          | String | True     |            | No         |             |
| AreaDialing     | String | True     |            | No         |             |
| CountryDialing  | String | True     |            | No         |             |
| DialNumber      | String | True     |            | No         |             |
| FormattedNumber | String | True     |            | No         |             |
| NameCodeValue   | String | True     |            | No         |             |

[Return to Top](#objects-supported)

## jobRequisitions

| Name                                             | Type    | ReadOnly | References | FilterOnly | Description |
| ------------------------------------------------ | ------- | -------- | ---------- | ---------- | ----------- |
| ItemID                                           | String  | True     |            | No         |             |
| PostingInstructionsCode                          | String  | True     |            | No         |             |
| PostingInstructionsLongName                      | String  | True     |            | No         |             |
| PostingInstructionsInternalIndicator             | Boolean | True     |            | No         |             |
| PostingChannelID                                 | String  | True     |            | No         |             |
| PostingChannelCode                               | String  | True     |            | No         |             |
| PostingChannelShortName                          | String  | True     |            | No         |             |
| PostingChannelLongName                           | String  | True     |            | No         |             |
| PostingChannelInternetAddress                    | String  | True     |            | No         |             |
| PostingChannelExternalIndicator                  | Boolean | True     |            | No         |             |
| PostingChannelDefaultIndicator                   | Boolean | True     |            | No         |             |
| PostingInstructionsExpireDate                    | Date    | True     |            | No         |             |
| PostingInstructionsResumeRequiredIndicator       | Boolean | True     |            | No         |             |
| PostingInstructionsValidityAttestationIndicator  | Boolean | True     |            | No         |             |
| PostingInstructionsPostDate                      | Date    | True     |            | No         |             |
| LinksHref                                        | String  | True     |            | No         |             |
| LinksRel                                         | String  | True     |            | No         |             |
| LinksTitle                                       | String  | True     |            | No         |             |
| SupportedLocaleCodes                             | String  | True     |            | No         |             |
| OpeningsNewPositionQuantity                      | Integer | True     |            | No         |             |
| WorkedInCountry                                  | String  | True     |            | No         |             |
| WorkerTypeCode                                   | String  | True     |            | No         |             |
| WorkerTypeShortName                              | String  | True     |            | No         |             |
| CompanyName                                      | String  | True     |            | No         |             |
| LocationVisibleIndicator                         | Boolean | True     |            | No         |             |
| CompensationVisibleIndicator                     | Boolean | True     |            | No         |             |
| OpeningsFilledQuantity                           | Integer | True     |            | No         |             |
| OrganizationalUnits                              | String  | True     |            | No         |             |
| OpeningsQuantity                                 | Integer | True     |            | No         |             |
| EvergreenIndicator                               | Boolean | True     |            | No         |             |
| ProjectedStartDate                               | Date    | True     |            | No         |             |
| ExternalIndicator                                | Boolean | True     |            | No         |             |
| VisibleToJobSeekerIndicator                      | Boolean | True     |            | No         |             |
| LieDetectorAcknowledgementIndicator              | Boolean | True     |            | No         |             |
| HiringManagerID                                  | String  | True     |            | No         |             |
| HiringManagerWorkerID                            | String  | True     |            | No         |             |
| HiringManagerGivenName                           | String  | True     |            | No         |             |
| HiringManagerFamilyName                          | String  | True     |            | No         |             |
| HiringManagerFormattedName                       | String  | True     |            | No         |             |
| ClientRequisitionID                              | String  | True     |            | No         |             |
| RequisitionEffectiveDate                         | Date    | True     |            | No         |             |
| RequisitionShortName                             | String  | True     |            | No         |             |
| RequisitionCode                                  | String  | True     |            | No         |             |
| JobCode                                          | String  | True     |            | No         |             |
| JobShortName                                     | String  | True     |            | No         |             |
| JobTitle                                         | String  | True     |            | No         |             |
| OccupationalClassificationsCode                  | String  | True     |            | No         |             |
| OccupationalClassificationsShortName             | String  | True     |            | No         |             |
| RequisitionLocationsID                           | String  | True     |            | No         |             |
| RequisitionLocationsPostalCode                   | String  | True     |            | No         |             |
| RequisitionLocationsCityName                     | String  | True     |            | No         |             |
| RequisitionLocationsCountrySubdivisionLevel1Code | String  | True     |            | No         |             |
| RequisitionLocationsAddressLine1                 | String  | True     |            | No         |             |
| RequisitionLocationsCountryCode                  | String  | True     |            | No         |             |
| RequisitionLocationsCode                         | String  | True     |            | No         |             |
| RequisitionLocationsShortName                    | String  | True     |            | No         |             |

[Return to Top](#objects-supported)

## JobRequisitionsOrganizationalUnits

| Name                 | Type   | ReadOnly | References | FilterOnly | Description |
| -------------------- | ------ | -------- | ---------- | ---------- | ----------- |
| JobRequisitionID     | String | True     |            | No         |             |
| OrganizationalUnitID | String | True     |            | No         |             |
| typeCodeValue        | String | True     |            | No         |             |
| typeCodeShortName    | String | True     |            | No         |             |
| nameCodeValue        | String | True     |            | No         |             |
| nameCodeShortName    | String | True     |            | No         |             |

[Return to Top](#objects-supported)

## MaritalStatusCode

| Name        | Type   | ReadOnly | References | FilterOnly | Description |
| ----------- | ------ | -------- | ---------- | ---------- | ----------- |
| CodeValue   | String | True     |            | No         |             |
| ShortName   | String | True     |            | No         |             |
| Description | String | True     |            | No         |             |

[Return to Top](#objects-supported)

## OnboardingTemplate

| Name   | Type   | ReadOnly | References | FilterOnly | Description |
| ------ | ------ | -------- | ---------- | ---------- | ----------- |
| ItemID | String | True     |            | No         |             |
| Code   | String | True     |            | No         |             |
| Name   | String | True     |            | No         |             |

[Return to Top](#objects-supported)

## PaidTimeOffBalances

| Name                        | Type   | ReadOnly | References | FilterOnly | Description |
| --------------------------- | ------ | -------- | ---------- | ---------- | ----------- |
| AssociateOID                | String | True     |            | No         |             |
| BalanceTypeCode             | String | True     |            | No         |             |
| BalanceTypeLabelName        | String | True     |            | No         |             |
| TotalQuantityValueNumber    | Double | True     |            | No         |             |
| TotalQuantityUnitTimeCode   | String | True     |            | No         |             |
| TotalQuantityLabelName      | String | True     |            | No         |             |
| TotalTime                   | String | True     |            | No         |             |
| AccrualBalances             | String | True     |            | No         |             |
| PaidTimeOffEntries          | String | True     |            | No         |             |
| PaidTimeOffPolicyCode       | String | True     |            | No         |             |
| PaidTimeOffPolicyLabelName  | String | True     |            | No         |             |
| AsOfDate                    | Date   | True     |            | No         |             |
| PositionRefPositionID       | String | True     |            | No         |             |
| PositionRefSchemeName       | String | True     |            | No         |             |
| PositionRefSchemeAgencyName | String | True     |            | No         |             |
| PositionReftitle            | String | True     |            | No         |             |

[Return to Top](#objects-supported)

## PaidTimeOffRequestEntries

| Name                       | Type   | ReadOnly | References | FilterOnly | Description |
| -------------------------- | ------ | -------- | ---------- | ---------- | ----------- |
| AssociateOID               | String | True     |            | No         |             |
| RequestID                  | String | True     |            | No         |             |
| timeOffEntryID             | String | True     |            | No         |             |
| paidTimeOffID              | String | True     |            | No         |             |
| paidTimeOffPolicyCode      | String | True     |            | No         |             |
| paidTimeOffPolicyLabelName | String | True     |            | No         |             |
| EntryStatusCode            | String | True     |            | No         |             |
| EntryStatusLabelName       | String | True     |            | No         |             |
| EarningTypeCode            | String | True     |            | No         |             |
| EarningTypeName            | String | True     |            | No         |             |
| StartDate                  | Date   | True     |            | No         |             |
| EndDate                    | Date   | True     |            | No         |             |
| startTime                  | String | True     |            | No         |             |
| TotalQuantityvalueNumber   | String | True     |            | No         |             |
| TotalQuantityunitTimeCode  | String | True     |            | No         |             |
| TotalQuantitylabelName     | String | True     |            | No         |             |
| Meta                       | String | True     |            | No         |             |

[Return to Top](#objects-supported)

## PaidTimeOffRequests

| Name                            | Type    | ReadOnly | References | FilterOnly | Description |
| ------------------------------- | ------- | -------- | ---------- | ---------- | ----------- |
| AssociateOID                    | String  | True     |            | No         |             |
| RequestID                       | String  | True     |            | No         |             |
| RequestStatusCode               | String  | True     |            | No         |             |
| RequestStatusLabelName          | String  | True     |            | No         |             |
| TotalQuantityvalueNumber        | String  | True     |            | No         |             |
| TotalQuantityunitTimeCode       | String  | True     |            | No         |             |
| TotalQuantitylabelName          | String  | True     |            | No         |             |
| TotalTime                       | String  | True     |            | No         |             |
| paidTimeOffEntries              | String  | True     |            | No         |             |
| RequestURI                      | String  | True     |            | No         |             |
| RequestDesc                     | String  | True     |            | No         |             |
| RequestStartDate                | Date    | True     |            | No         |             |
| MetadataEntitlementCodes        | String  | True     |            | No         |             |
| MetaMultiPeriodRequestIndicator | Boolean | True     |            | No         |             |
| Actions                         | String  | True     |            | No         |             |
| RequestorComment                | String  | True     |            | No         |             |
| ApprovalDueDate                 | Date    | True     |            | No         |             |
| PositionRefPositionID           | String  | True     |            | No         |             |
| PositionRefSchemeName           | String  | True     |            | No         |             |
| PositionRefSchemeAgencyName     | String  | True     |            | No         |             |
| PositionReftitle                | String  | True     |            | No         |             |

[Return to Top](#objects-supported)

## PayrollGroup

| Name     | Type   | ReadOnly | References | FilterOnly | Description |
| -------- | ------ | -------- | ---------- | ---------- | ----------- |
| Code     | String | True     |            | No         |             |
| Name     | String | True     |            | No         |             |
| Category | String | True     |            | No         |             |

[Return to Top](#objects-supported)

## PayrollMemos

| Name                        | Type   | ReadOnly | References                         | FilterOnly | Description                                                |
| --------------------------- | ------ | -------- | ---------------------------------- | ---------- | ---------------------------------------------------------- |
| ItemID                      | String | True     | [PayrollRuns.ItemID](#payrollruns) | No         | The unique identifier of a instance within the collection. |
| AssociateOID                | String | True     |                                    | No         |                                                            |
| MemoIDDescription           | String | True     |                                    | No         |                                                            |
| MemoIDValue                 | String | True     |                                    | No         |                                                            |
| MemoIDAlternateDescriptions | String | True     |                                    | No         |                                                            |
| MemoAmountValue             | Double | True     |                                    | No         |                                                            |
| ConfigurationTags           | String | True     |                                    | No         |                                                            |

[Return to Top](#objects-supported)

## PayrollRuns

| Name                                      | Type   | ReadOnly | References                         | FilterOnly | Description                                                                                                                                                                                                                                                                                                                        |
| ----------------------------------------- | ------ | -------- | ---------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ItemID [KEY]                              | String | True     |                                    | No         | The unique identifier of a instance within the collection.                                                                                                                                                                                                                                                                         |
| PayrollProcessingJobID                    | String | False    |                                    | No         | The unique identifier of the related payroll processing job. This is generated as the result of the payrollProcessingJob.initiate event.                                                                                                                                                                                           |
| AlternateJobIDs                           | String | True     |                                    | No         |                                                                                                                                                                                                                                                                                                                                    |
| PayrollRegionCodeValue                    | String | True     |                                    | No         | The region in which the payroll is processed.                                                                                                                                                                                                                                                                                      |
| PayrollGroupCodeValue                     | String | False    | [PayrollGroup.Code](#payrollgroup) | No         | The payroll group code relevant to payroll processing.                                                                                                                                                                                                                                                                             |
| PayrollGroupCodeShortName                 | String | True     |                                    | No         | Short description of the related code.                                                                                                                                                                                                                                                                                             |
| PayrollGroupCodeLongName                  | String | True     |                                    | No         | Long description of the related code.                                                                                                                                                                                                                                                                                              |
| PayrollScheduleReferencePayrollScheduleID | String | True     |                                    | No         | The unique identifier of the payroll schedule associated with the payroll output.                                                                                                                                                                                                                                                  |
| PayrollScheduleReferenceScheduleEntryID   | String | True     |                                    | No         | The unique identifier of payroll schedule entry associated to the payroll schedule associated with the payroll output.                                                                                                                                                                                                             |
| PayrollScheduleReferencePayrollWeekNumber | String | True     |                                    | No         | The week number for a payroll in the payroll schedule. This does not necessarily align with the calendar week number.                                                                                                                                                                                                              |
| PayrollScheduleReferencePayrollYear       | String | True     |                                    | No         | The year associated to a payroll in the payroll schedule.                                                                                                                                                                                                                                                                          |
| PayrollScheduleReferencePayrollRunNumber  | String | True     |                                    | No         | For a given payroll week number, this is the numbered run for that week.                                                                                                                                                                                                                                                           |
| PayrollProcessingJobStatusCodeValue       | String | True     |                                    | No         | The Job status code of the payroll processing.                                                                                                                                                                                                                                                                                     |
| PayrollProcessingJobStatusCodeShortName   | String | True     |                                    | No         | Short description of the related Job status code.                                                                                                                                                                                                                                                                                  |
| PayrollProcessingJobStatusCodelongName    | String | True     |                                    | No         | Long description of the related Job status code.                                                                                                                                                                                                                                                                                   |
| AssociatePayments                         | String | True     |                                    | No         | This column will return data. If level set to detail.                                                                                                                                                                                                                                                                              |
| level                                     | String | False    |                                    | Yes        |                                                                                                                                                                                                                                                                                                                                    |
| AssociateOID                              | String | False    |                                    | Yes        | Payroll Insert Only                                                                                                                                                                                                                                                                                                                |
| PayrollWeekNumber                         | String | False    |                                    | Yes        | Payroll Insert Only                                                                                                                                                                                                                                                                                                                |
| PayrollFileNumber                         | String | False    |                                    | Yes        | Payroll Insert Only                                                                                                                                                                                                                                                                                                                |
| PayNumber                                 | String | False    |                                    | Yes        | Payroll Insert Only                                                                                                                                                                                                                                                                                                                |
| EarningInputs                             | String | False    |                                    | Yes        | Payroll Insert Only. Following Modifier codes are supported for pay data input 1 - 'Hours 1 (Regular)', 2 - 'Hours 3 Code & Quantity', 3 - 'Hours 3 Code & Quantity', 4 - 'Hours 4 Code & Quantity', 7 - 'Earnings 3 Code & Amount', 8 - 'Earnings 4 Code & Amount', 9 - 'Earnings 5 Code & Amount', 24 - 'Temporary Hourly Rate'. |
| DeductionInputs                           | String | False    |                                    | Yes        | Payroll Insert Only                                                                                                                                                                                                                                                                                                                |
| ReimbursementInputs                       | String | False    |                                    | Yes        | Payroll Insert Only                                                                                                                                                                                                                                                                                                                |

[Return to Top](#objects-supported)

## PersonalContacts

| Name                                           | Type   | ReadOnly | References                       | FilterOnly | Description |
| ---------------------------------------------- | ------ | -------- | -------------------------------- | ---------- | ----------- |
| PersonName                                     | String | True     |                                  | No         |             |
| AddressLine1                                   | String | True     |                                  | No         |             |
| AddressLine2                                   | String | True     |                                  | No         |             |
| AddressLine3                                   | String | True     |                                  | No         |             |
| AddressCityName                                | String | True     |                                  | No         |             |
| AddressCountrySubdivisionLevel1SubdivisionType | String | True     |                                  | No         |             |
| AddressCountrySubdivisionLevel1Code            | String | True     |                                  | No         |             |
| AddressCountrySubdivisionLevel1ShortName       | String | True     |                                  | No         |             |
| AddressCountrySubdivisionLevel1LongName        | String | True     |                                  | No         |             |
| AddressCountryCode                             | String | True     |                                  | No         |             |
| AddressPostalCode                              | String | True     |                                  | No         |             |
| CommunicationLandlines                         | String | False    |                                  | No         |             |
| CommunicationMobiles                           | String | False    |                                  | No         |             |
| CommunicationEmails                            | String | False    |                                  | No         |             |
| ContactTypeCode                                | String | True     |                                  | No         |             |
| ContactTypeCodeShortName                       | String | True     |                                  | No         |             |
| RelationshipTypeCode                           | String | True     |                                  | No         |             |
| RelationshipTypeCodeShortName                  | String | True     |                                  | No         |             |
| PrecedenceCode                                 | String | True     |                                  | No         |             |
| PrecedenceCodeShortName                        | String | True     |                                  | No         |             |
| ItemID                                         | String | True     |                                  | No         |             |
| AssociateOID                                   | String | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## QualificationAffixCode

| Name        | Type   | ReadOnly | References | FilterOnly | Description |
| ----------- | ------ | -------- | ---------- | ---------- | ----------- |
| CodeValue   | String | True     |            | No         |             |
| ShortName   | String | True     |            | No         |             |
| LongName    | String | True     |            | No         |             |
| Description | String | True     |            | No         |             |

[Return to Top](#objects-supported)

## ReimbursementInputCode

| Name        | Type   | ReadOnly | References | FilterOnly | Description |
| ----------- | ------ | -------- | ---------- | ---------- | ----------- |
| CodeValue   | String | True     |            | No         |             |
| ShortName   | String | True     |            | No         |             |
| Description | String | True     |            | No         |             |

[Return to Top](#objects-supported)

## TeamTimeCards

| Name                          | Type    | ReadOnly | References                       | FilterOnly | Description                                     |
| ----------------------------- | ------- | -------- | -------------------------------- | ---------- | ----------------------------------------------- |
| AssociateOID                  | String  | True     | [Workers.AssociateOID](#workers) | No         |                                                 |
| WorkerID                      | String  | True     |                                  | No         |                                                 |
| TimeCardID                    | String  | True     |                                  | No         |                                                 |
| PersonLegalName               | String  | True     |                                  | No         |                                                 |
| PersonLegalFamilyName1        | String  | True     |                                  | No         |                                                 |
| PersonLegalFormattedName      | String  | True     |                                  | No         |                                                 |
| ProcessingStatusCodeValue     | String  | True     |                                  | No         |                                                 |
| ProcessingStatusCodeShortName | String  | True     |                                  | No         |                                                 |
| periodCodeValue               | String  | True     |                                  | No         | Supported values: current, next, previous, etc. |
| periodCodeShortName           | String  | True     |                                  | No         |                                                 |
| periodCodeLongName            | String  | True     |                                  | No         |                                                 |
| TimePeriodStartDate           | String  | False    |                                  | No         |                                                 |
| TimePeriodEndDate             | String  | False    |                                  | No         |                                                 |
| TimePeriodPeriodStatus        | String  | True     |                                  | No         |                                                 |
| PositionID                    | String  | True     |                                  | No         |                                                 |
| PeriodTotals                  | String  | True     |                                  | No         |                                                 |
| DailyTotals                   | String  | True     |                                  | No         |                                                 |
| TotalPeriodTimeDuration       | String  | True     |                                  | No         |                                                 |
| HomeLaborAllocations          | String  | True     |                                  | No         |                                                 |
| ExceptionsIndicator           | Boolean | True     |                                  | No         |                                                 |
| ManagerOID                    | String  | True     | [Workers.AssociateOID](#workers) | No         |                                                 |

[Return to Top](#objects-supported)

## TeamTimeCardsAllTeams

| Name                          | Type    | ReadOnly | References                       | FilterOnly | Description                                     |
| ----------------------------- | ------- | -------- | -------------------------------- | ---------- | ----------------------------------------------- |
| AssociateOID                  | String  | True     | [Workers.AssociateOID](#workers) | No         |                                                 |
| WorkerID                      | String  | True     |                                  | No         |                                                 |
| TimeCardID                    | String  | True     |                                  | No         |                                                 |
| PersonLegalName               | String  | True     |                                  | No         |                                                 |
| PersonLegalFamilyName1        | String  | True     |                                  | No         |                                                 |
| PersonLegalFormattedName      | String  | True     |                                  | No         |                                                 |
| ProcessingStatusCodeValue     | String  | True     |                                  | No         |                                                 |
| ProcessingStatusCodeShortName | String  | True     |                                  | No         |                                                 |
| periodCodeValue               | String  | True     |                                  | No         | Supported values: current, next, previous, etc. |
| periodCodeShortName           | String  | True     |                                  | No         |                                                 |
| periodCodeLongName            | String  | True     |                                  | No         |                                                 |
| TimePeriodStartDate           | Date    | True     |                                  | No         |                                                 |
| TimePeriodEndDate             | Date    | True     |                                  | No         |                                                 |
| TimePeriodPeriodStatus        | String  | True     |                                  | No         |                                                 |
| PositionID                    | String  | True     |                                  | No         |                                                 |
| PeriodTotals                  | String  | True     |                                  | No         |                                                 |
| DailyTotals                   | String  | True     |                                  | No         |                                                 |
| TotalPeriodTimeDuration       | String  | True     |                                  | No         |                                                 |
| HomeLaborAllocations          | String  | True     |                                  | No         |                                                 |
| ExceptionsIndicator           | Boolean | True     |                                  | No         |                                                 |
| ManagerOID                    | String  | True     | [Workers.AssociateOID](#workers) | No         |                                                 |

[Return to Top](#objects-supported)

## TeamTimeCardsDailyTotals

| Name                    | Type   | ReadOnly | References                       | FilterOnly | Description                                     |
| ----------------------- | ------ | -------- | -------------------------------- | ---------- | ----------------------------------------------- |
| AssociateOID            | String | True     | [Workers.AssociateOID](#workers) | No         |                                                 |
| WorkerID                | String | True     |                                  | No         |                                                 |
| TimeCardID              | String | True     |                                  | No         |                                                 |
| EntryDate               | Date   | True     |                                  | No         |                                                 |
| PayCodeCodeValue        | String | True     |                                  | No         |                                                 |
| RateBaseMultiplierValue | String | True     |                                  | No         |                                                 |
| RateAmountValue         | Double | True     |                                  | No         |                                                 |
| RateCurrencyCode        | String | True     |                                  | No         |                                                 |
| TimeDuration            | String | True     |                                  | No         |                                                 |
| HomeLaborAllocations    | String | True     |                                  | No         |                                                 |
| DayEntries              | String | True     |                                  | No         |                                                 |
| ManagerOID              | String | True     | [Workers.AssociateOID](#workers) | No         |                                                 |
| periodCodeValue         | String | False    |                                  | No         | Supported values: current, next, previous, etc. |
| TimePeriodStartDate     | String | False    |                                  | No         |                                                 |
| TimePeriodEndDate       | String | False    |                                  | No         |                                                 |

[Return to Top](#objects-supported)

## TeamTimeCardsDayEntries

| Name                            | Type   | ReadOnly | References                       | FilterOnly | Description                                     |
| ------------------------------- | ------ | -------- | -------------------------------- | ---------- | ----------------------------------------------- |
| AssociateOID                    | String | True     | [Workers.AssociateOID](#workers) | No         |                                                 |
| WorkerID                        | String | True     |                                  | No         |                                                 |
| TimeCardID                      | String | True     |                                  | No         |                                                 |
| EntryDate                       | Date   | True     |                                  | No         |                                                 |
| TotalPeriodTimeDuration         | String | True     |                                  | No         |                                                 |
| TimeEntryID                     | String | True     |                                  | No         |                                                 |
| TimeEntryTypeCode               | String | True     |                                  | No         |                                                 |
| TimeEntryStartPeriod            | String | True     |                                  | No         |                                                 |
| TimeEntryEndPeriod              | String | True     |                                  | No         |                                                 |
| TimeEntryLaborAllocations       | String | True     |                                  | No         |                                                 |
| TimeEntryExceptions             | String | True     |                                  | No         |                                                 |
| TimeEntryTimeDuration           | String | True     |                                  | No         |                                                 |
| TimeEntryActions                | String | True     |                                  | No         |                                                 |
| TimeEntryStatusCodeValue        | String | True     |                                  | No         |                                                 |
| TimeEntryStatusShortName        | String | True     |                                  | No         |                                                 |
| TimeEntryTotalsPayCodeValue     | String | True     |                                  | No         |                                                 |
| TimeEntryTotalsRateMultiplier   | String | True     |                                  | No         |                                                 |
| TimeEntryTotalsRateAmountValue  | String | True     |                                  | No         |                                                 |
| TimeEntryTotalsRateCurrencyCode | String | True     |                                  | No         |                                                 |
| TimeEntryTotalsTimeDuration     | String | True     |                                  | No         |                                                 |
| ManagerOID                      | String | True     | [Workers.AssociateOID](#workers) | No         |                                                 |
| periodCodeValue                 | String | False    |                                  | No         | Supported values: current, next, previous, etc. |
| TimePeriodStartDate             | String | False    |                                  | No         |                                                 |
| TimePeriodEndDate               | String | False    |                                  | No         |                                                 |

[Return to Top](#objects-supported)

## TeamTimeCardsHomeLaborAllocations

| Name                        | Type   | ReadOnly | References                       | FilterOnly | Description                                     |
| --------------------------- | ------ | -------- | -------------------------------- | ---------- | ----------------------------------------------- |
| AssociateOID                | String | True     | [Workers.AssociateOID](#workers) | No         |                                                 |
| WorkerID                    | String | True     |                                  | No         |                                                 |
| TimeCardID                  | String | True     |                                  | No         |                                                 |
| AllocationCode              | String | True     |                                  | No         |                                                 |
| AllocationTypeCodeValue     | String | True     |                                  | No         |                                                 |
| AllocationTypeCodeShortName | String | True     |                                  | No         |                                                 |
| ManagerOID                  | String | True     | [Workers.AssociateOID](#workers) | No         |                                                 |
| periodCodeValue             | String | False    |                                  | No         | Supported values: current, next, previous, etc. |
| TimePeriodEndDate           | String | False    |                                  | No         |                                                 |

[Return to Top](#objects-supported)

## TeamTimeCardsPeriodTotals

| Name                    | Type   | ReadOnly | References                       | FilterOnly | Description                                     |
| ----------------------- | ------ | -------- | -------------------------------- | ---------- | ----------------------------------------------- |
| AssociateOID            | String | True     | [Workers.AssociateOID](#workers) | No         |                                                 |
| WorkerID                | String | True     |                                  | No         |                                                 |
| TimeCardID              | String | True     |                                  | No         |                                                 |
| payCodecodeValue        | String | True     |                                  | No         |                                                 |
| RateBaseMultiplierValue | String | True     |                                  | No         |                                                 |
| RateAmountValue         | Double | True     |                                  | No         |                                                 |
| RateCurrencyCode        | String | True     |                                  | No         |                                                 |
| TimeDuration            | String | True     |                                  | No         |                                                 |
| ManagerOID              | String | True     | [Workers.AssociateOID](#workers) | No         |                                                 |
| periodCodeValue         | String | False    |                                  | No         | Supported values: current, next, previous, etc. |
| TimePeriodStartDate     | String | False    |                                  | No         |                                                 |
| TimePeriodEndDate       | String | False    |                                  | No         |                                                 |

[Return to Top](#objects-supported)

## TimeCards

| Name                          | Type   | ReadOnly | References                       | FilterOnly | Description                                     |
| ----------------------------- | ------ | -------- | -------------------------------- | ---------- | ----------------------------------------------- |
| AssociateOID                  | String | True     | [Workers.AssociateOID](#workers) | No         |                                                 |
| WorkerID                      | String | True     |                                  | No         |                                                 |
| TimeCardID                    | String | True     |                                  | No         |                                                 |
| PersonLegalName               | String | True     |                                  | No         |                                                 |
| PersonLegalFamilyName1        | String | True     |                                  | No         |                                                 |
| PersonLegalFormattedName      | String | True     |                                  | No         |                                                 |
| ProcessingStatusCodeValue     | String | True     |                                  | No         |                                                 |
| ProcessingStatusCodeShortName | String | True     |                                  | No         |                                                 |
| periodCodeValue               | String | True     |                                  | No         | Supported values: current, next, previous, etc. |
| periodCodeShortName           | String | True     |                                  | No         |                                                 |
| periodCodeLongName            | String | True     |                                  | No         |                                                 |
| TimePeriodStartDate           | String | False    |                                  | No         |                                                 |
| TimePeriodEndDate             | String | False    |                                  | No         |                                                 |
| TimePeriodPeriodStatus        | String | True     |                                  | No         |                                                 |
| PositionID                    | String | True     |                                  | No         |                                                 |
| ExceptionCounts               | String | True     |                                  | No         |                                                 |
| PeriodTotals                  | String | True     |                                  | No         |                                                 |
| DailyTotals                   | String | True     |                                  | No         |                                                 |
| TotalPeriodTimeDuration       | String | True     |                                  | No         |                                                 |
| HomeLaborAllocations          | String | True     |                                  | No         |                                                 |
| Actions                       | String | True     |                                  | No         |                                                 |

[Return to Top](#objects-supported)

## TimeCardsAllActiveWorkers

| Name                          | Type   | ReadOnly | References                       | FilterOnly | Description                                     |
| ----------------------------- | ------ | -------- | -------------------------------- | ---------- | ----------------------------------------------- |
| AssociateOID [KEY]            | String | True     | [Workers.AssociateOID](#workers) | No         |                                                 |
| WorkerID [KEY]                | String | True     |                                  | No         |                                                 |
| TimeCardID [KEY]              | String | True     |                                  | No         |                                                 |
| PersonLegalName               | String | True     |                                  | No         |                                                 |
| PersonLegalFamilyName1        | String | True     |                                  | No         |                                                 |
| PersonLegalFormattedName      | String | True     |                                  | No         |                                                 |
| ProcessingStatusCodeValue     | String | True     |                                  | No         |                                                 |
| ProcessingStatusCodeShortName | String | True     |                                  | No         |                                                 |
| periodCodeValue               | String | True     |                                  | No         | Supported values: current, next, previous, etc. |
| periodCodeShortName           | String | True     |                                  | No         |                                                 |
| periodCodeLongName            | String | True     |                                  | No         |                                                 |
| TimePeriodStartDate           | String | True     |                                  | No         |                                                 |
| TimePeriodEndDate             | String | True     |                                  | No         |                                                 |
| TimePeriodPeriodStatus        | String | True     |                                  | No         |                                                 |
| PositionID                    | String | True     |                                  | No         |                                                 |
| ExceptionCounts               | String | True     |                                  | No         |                                                 |
| PeriodTotals                  | String | True     |                                  | No         |                                                 |
| DailyTotals                   | String | True     |                                  | No         |                                                 |
| TotalPeriodTimeDuration       | String | True     |                                  | No         |                                                 |
| HomeLaborAllocations          | String | True     |                                  | No         |                                                 |
| Actions                       | String | True     |                                  | No         |                                                 |

[Return to Top](#objects-supported)

## TimeCardsDailyTotals

| Name                    | Type   | ReadOnly | References                       | FilterOnly | Description                                     |
| ----------------------- | ------ | -------- | -------------------------------- | ---------- | ----------------------------------------------- |
| AssociateOID            | String | True     | [Workers.AssociateOID](#workers) | No         |                                                 |
| WorkerID                | String | True     |                                  | No         |                                                 |
| TimeCardID              | String | True     |                                  | No         |                                                 |
| EntryDate               | Date   | True     |                                  | No         |                                                 |
| PayCodeCodeValue        | String | True     |                                  | No         |                                                 |
| PayCodeShortName        | String | True     |                                  | No         |                                                 |
| RateBaseMultiplierValue | String | True     |                                  | No         |                                                 |
| RateAmountValue         | Double | True     |                                  | No         |                                                 |
| RateCurrencyCode        | String | True     |                                  | No         |                                                 |
| TimeDuration            | String | True     |                                  | No         |                                                 |
| periodCodeValue         | String | False    |                                  | No         | Supported values: current, next, previous, etc. |
| TimePeriodStartDate     | String | False    |                                  | No         |                                                 |
| TimePeriodEndDate       | String | False    |                                  | No         |                                                 |

[Return to Top](#objects-supported)

## TimeCardsPeriodTotals

| Name                    | Type   | ReadOnly | References                       | FilterOnly | Description                                     |
| ----------------------- | ------ | -------- | -------------------------------- | ---------- | ----------------------------------------------- |
| AssociateOID            | String | True     | [Workers.AssociateOID](#workers) | No         |                                                 |
| WorkerID                | String | True     |                                  | No         |                                                 |
| TimeCardID              | String | True     |                                  | No         |                                                 |
| payCodecodeValue        | String | True     |                                  | No         |                                                 |
| payCodeshortName        | String | True     |                                  | No         |                                                 |
| RateBaseMultiplierValue | String | True     |                                  | No         |                                                 |
| RateAmountValue         | Double | True     |                                  | No         |                                                 |
| RateCurrencyCode        | String | True     |                                  | No         |                                                 |
| TimeDuration            | String | True     |                                  | No         |                                                 |
| periodCodeValue         | String | False    |                                  | No         | Supported values: current, next, previous, etc. |
| TimePeriodStartDate     | String | False    |                                  | No         |                                                 |
| TimePeriodEndDate       | String | False    |                                  | No         |                                                 |

[Return to Top](#objects-supported)

## WageLawCoverageCode

| Name      | Type   | ReadOnly | References | FilterOnly | Description |
| --------- | ------ | -------- | ---------- | ---------- | ----------- |
| CodeValue | String | True     |            | No         |             |
| ShortName | String | True     |            | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentCustomHistoryCustomGroupAmountFields

| Name                  | Type    | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AmountValue           | Integer | True     |                                  | No         |             |
| CategoryCodeCodeValue | String  | True     |                                  | No         |             |
| CategoryCodeLongName  | String  | True     |                                  | No         |             |
| CategoryCodeShortName | String  | True     |                                  | No         |             |
| CurrencyCode          | String  | True     |                                  | No         |             |
| ItemID                | String  | True     |                                  | No         |             |
| NameCodeCodeValue     | String  | True     |                                  | No         |             |
| NameCodeLongName      | String  | True     |                                  | No         |             |
| NameCodeShortName     | String  | True     |                                  | No         |             |
| AssociateOID          | String  | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentCustomHistoryCustomGroupCodeFields

| Name                  | Type   | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------ | -------- | -------------------------------- | ---------- | ----------- |
| CategoryCodeCodeValue | String | True     |                                  | No         |             |
| CategoryCodeLongName  | String | True     |                                  | No         |             |
| CategoryCodeShortName | String | True     |                                  | No         |             |
| CodeValue             | String | True     |                                  | No         |             |
| ItemID                | String | True     |                                  | No         |             |
| LongName              | String | True     |                                  | No         |             |
| NameCodeCodeValue     | String | True     |                                  | No         |             |
| NameCodeLongName      | String | True     |                                  | No         |             |
| NameCodeShortName     | String | True     |                                  | No         |             |
| ShortName             | String | True     |                                  | No         |             |
| AssociateOID          | String | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentCustomHistoryCustomGroupDateFields

| Name                  | Type   | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------ | -------- | -------------------------------- | ---------- | ----------- |
| CategoryCodeCodeValue | String | True     |                                  | No         |             |
| CategoryCodeLongName  | String | True     |                                  | No         |             |
| CategoryCodeShortName | String | True     |                                  | No         |             |
| DateValue             | Date   | True     |                                  | No         |             |
| ItemID                | String | True     |                                  | No         |             |
| NameCodeCodeValue     | String | True     |                                  | No         |             |
| NameCodeLongName      | String | True     |                                  | No         |             |
| NameCodeShortName     | String | True     |                                  | No         |             |
| AssociateOID          | String | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentCustomHistoryCustomGroupDateTimeFields

| Name                  | Type     | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | -------- | -------- | -------------------------------- | ---------- | ----------- |
| CategoryCodeCodeValue | String   | True     |                                  | No         |             |
| CategoryCodeLongName  | String   | True     |                                  | No         |             |
| CategoryCodeShortName | String   | True     |                                  | No         |             |
| DateTimeValue         | Datetime | True     |                                  | No         |             |
| ItemID                | String   | True     |                                  | No         |             |
| NameCodeCodeValue     | String   | True     |                                  | No         |             |
| NameCodeLongName      | String   | True     |                                  | No         |             |
| NameCodeShortName     | String   | True     |                                  | No         |             |
| AssociateOID          | String   | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentCustomHistoryCustomGroupIndicatorFields

| Name                  | Type    | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| CategoryCodeCodeValue | String  | True     |                                  | No         |             |
| CategoryCodeLongName  | String  | True     |                                  | No         |             |
| CategoryCodeShortName | String  | True     |                                  | No         |             |
| IndicatorValue        | Boolean | True     |                                  | No         |             |
| ItemID                | String  | True     |                                  | No         |             |
| NameCodeCodeValue     | String  | True     |                                  | No         |             |
| NameCodeLongName      | String  | True     |                                  | No         |             |
| NameCodeShortName     | String  | True     |                                  | No         |             |
| AssociateOID          | String  | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentCustomHistoryCustomGroupLinks

| Name             | Type   | ReadOnly | References                       | FilterOnly | Description |
| ---------------- | ------ | -------- | -------------------------------- | ---------- | ----------- |
| EncType          | String | True     |                                  | No         |             |
| Href             | String | True     |                                  | No         |             |
| MediaType        | String | True     |                                  | No         |             |
| Method           | String | True     |                                  | No         |             |
| PayLoadArguments | String | True     |                                  | No         |             |
| Rel              | String | True     |                                  | No         |             |
| Schema           | String | True     |                                  | No         |             |
| TargetSchema     | String | True     |                                  | No         |             |
| Title            | String | True     |                                  | No         |             |
| AssociateOID     | String | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentCustomHistoryCustomGroupNumberFields

| Name                  | Type    | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| CategoryCodeCodeValue | String  | True     |                                  | No         |             |
| CategoryCodeLongName  | String  | True     |                                  | No         |             |
| CategoryCodeShortName | String  | True     |                                  | No         |             |
| ItemID                | String  | True     |                                  | No         |             |
| NameCodeCodeValue     | String  | True     |                                  | No         |             |
| NameCodeLongName      | String  | True     |                                  | No         |             |
| NameCodeShortName     | String  | True     |                                  | No         |             |
| NumberValue           | Integer | True     |                                  | No         |             |
| AssociateOID          | String  | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentCustomHistoryCustomGroupPercentFields

| Name                  | Type    | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| CategoryCodeCodeValue | String  | True     |                                  | No         |             |
| CategoryCodeLongName  | String  | True     |                                  | No         |             |
| CategoryCodeShortName | String  | True     |                                  | No         |             |
| ItemID                | String  | True     |                                  | No         |             |
| NameCodeCodeValue     | String  | True     |                                  | No         |             |
| NameCodeLongName      | String  | True     |                                  | No         |             |
| NameCodeShortName     | String  | True     |                                  | No         |             |
| PercentValue          | Integer | True     |                                  | No         |             |
| AssociateOID          | String  | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentCustomHistoryCustomGroupStringFields

| Name                  | Type   | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------ | -------- | -------------------------------- | ---------- | ----------- |
| CategoryCodeCodeValue | String | True     |                                  | No         |             |
| CategoryCodeLongName  | String | True     |                                  | No         |             |
| CategoryCodeShortName | String | True     |                                  | No         |             |
| ItemID                | String | True     |                                  | No         |             |
| NameCodeCodeValue     | String | True     |                                  | No         |             |
| NameCodeLongName      | String | True     |                                  | No         |             |
| NameCodeShortName     | String | True     |                                  | No         |             |
| StringValue           | String | True     |                                  | No         |             |
| AssociateOID          | String | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentCustomHistoryCustomGroupTelephoneFields

| Name                  | Type   | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------ | -------- | -------------------------------- | ---------- | ----------- |
| Access                | String | True     |                                  | No         |             |
| AreaDialing           | String | True     |                                  | No         |             |
| CategoryCodeCodeValue | String | True     |                                  | No         |             |
| CategoryCodeLongName  | String | True     |                                  | No         |             |
| CategoryCodeShortName | String | True     |                                  | No         |             |
| CountryDialing        | String | True     |                                  | No         |             |
| DialNumber            | String | True     |                                  | No         |             |
| Extension             | String | True     |                                  | No         |             |
| FormattedNumber       | String | True     |                                  | No         |             |
| ItemID                | String | True     |                                  | No         |             |
| NameCodeCodeValue     | String | True     |                                  | No         |             |
| NameCodeLongName      | String | True     |                                  | No         |             |
| NameCodeShortName     | String | True     |                                  | No         |             |
| AssociateOID          | String | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentHistory

| Name                                                           | Type    | ReadOnly | References                       | FilterOnly | Description |
| -------------------------------------------------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| PrimaryIndicator                                               | Boolean | True     |                                  | No         |             |
| OfferExtensionDate                                             | Date    | True     |                                  | No         |             |
| OfferAcceptanceDate                                            | Date    | True     |                                  | No         |             |
| HireDate                                                       | Date    | True     |                                  | No         |             |
| SeniorityDate                                                  | Date    | True     |                                  | No         |             |
| ExpectedStartDate                                              | Date    | True     |                                  | No         |             |
| ActualStartDate                                                | Date    | True     |                                  | No         |             |
| TerminationDate                                                | Date    | True     |                                  | No         |             |
| AssignmentStatusCode                                           | String  | True     |                                  | No         |             |
| AssignmentStatusCodeValue                                      | String  | True     |                                  | No         |             |
| AssignmentStatusLongName                                       | String  | True     |                                  | No         |             |
| AssignmentStatusreasonCodeValue                                | String  | True     |                                  | No         |             |
| AssignmentStatusreasonCodeShortName                            | String  | True     |                                  | No         |             |
| AssignmentStatusreasonCodeLongName                             | String  | True     |                                  | No         |             |
| AssignmentStatusEffectiveDate                                  | Date    | True     |                                  | No         |             |
| WorkerTypeCodeValue                                            | String  | True     |                                  | No         |             |
| WorkerTypeShortName                                            | String  | True     |                                  | No         |             |
| WorkerTypeLongName                                             | String  | True     |                                  | No         |             |
| AssignmentTermCodeValue                                        | String  | True     |                                  | No         |             |
| AssignmentTermCodeShortName                                    | String  | True     |                                  | No         |             |
| AssignmentTermCodeLongName                                     | String  | True     |                                  | No         |             |
| WorkLevelCodeValue                                             | String  | True     |                                  | No         |             |
| WorkLevelCodeShortName                                         | String  | True     |                                  | No         |             |
| WorkLevelCodeLongName                                          | String  | True     |                                  | No         |             |
| NationalityContextCodeValue                                    | String  | True     |                                  | No         |             |
| NationalityContextCodeShortName                                | String  | True     |                                  | No         |             |
| NationalityContextCodeLongName                                 | String  | True     |                                  | No         |             |
| VipIndicator                                                   | Boolean | True     |                                  | No         |             |
| VipTypeCodeValue                                               | String  | True     |                                  | No         |             |
| VipTypeCodeShortName                                           | String  | True     |                                  | No         |             |
| VipTypeCodeLongName                                            | String  | True     |                                  | No         |             |
| ExecutiveIndicator                                             | Boolean | True     |                                  | No         |             |
| ExecutiveTypeCodeValue                                         | String  | True     |                                  | No         |             |
| ExecutiveTypeCodeShortName                                     | String  | True     |                                  | No         |             |
| ExecutiveTypeCodeLongName                                      | String  | True     |                                  | No         |             |
| OfficerIndicator                                               | Boolean | True     |                                  | No         |             |
| OfficerTypeCodeValue                                           | String  | True     |                                  | No         |             |
| OfficerTypeCodeShortName                                       | String  | True     |                                  | No         |             |
| OfficerTypeCodeLongName                                        | String  | True     |                                  | No         |             |
| ManagementPositionIndicator                                    | Boolean | True     |                                  | No         |             |
| LegalEntityID                                                  | String  | True     |                                  | No         |             |
| HighlyCompensatedIndicator                                     | Boolean | True     |                                  | No         |             |
| HighlyCompensatedTypeCodeValue                                 | String  | True     |                                  | No         |             |
| HighlyCompensatedTypeCodeShortName                             | String  | True     |                                  | No         |             |
| HighlyCompensatedTypeCodeLongName                              | String  | True     |                                  | No         |             |
| StockOwnerIndicator                                            | Boolean | True     |                                  | No         |             |
| StockOwnerPercentage                                           | Double  | True     |                                  | No         |             |
| JobCodeValue                                                   | String  | True     |                                  | No         |             |
| JobCodeShortName                                               | String  | True     |                                  | No         |             |
| JobCodeLongName                                                | String  | True     |                                  | No         |             |
| JobTitle                                                       | String  | True     |                                  | No         |             |
| WageLawCoverageCodeValue                                       | String  | True     |                                  | No         |             |
| WageLawCoverageCodeShortName                                   | String  | True     |                                  | No         |             |
| WageLawCoverageCodeLongName                                    | String  | True     |                                  | No         |             |
| WageLawCoverageLawNameCodeValue                                | String  | True     |                                  | No         |             |
| WageLawCoverageLawNameCodeShortName                            | String  | True     |                                  | No         |             |
| WageLawCoverageLawNameCodeLongName                             | String  | True     |                                  | No         |             |
| PositionID                                                     | String  | True     |                                  | No         |             |
| PositionTitle                                                  | String  | True     |                                  | No         |             |
| LaborUnionCodeValue                                            | String  | True     |                                  | No         |             |
| LaborUnionshortName                                            | String  | True     |                                  | No         |             |
| LaborUnionlongName                                             | String  | True     |                                  | No         |             |
| LaborUnionSeniorityDate                                        | Date    | True     |                                  | No         |             |
| BargainingUnitCodeValue                                        | String  | True     |                                  | No         |             |
| BargainingUnitshortName                                        | String  | True     |                                  | No         |             |
| BargainingUnitlongName                                         | String  | True     |                                  | No         |             |
| BargainingUnitSeniorityDate                                    | Date    | True     |                                  | No         |             |
| WorkShiftCodeValue                                             | String  | True     |                                  | No         |             |
| WorkShiftCodeshortName                                         | String  | True     |                                  | No         |             |
| WorkShiftCodelongName                                          | String  | True     |                                  | No         |             |
| WorkArrangementCodeValue                                       | String  | True     |                                  | No         |             |
| WorkArrangementCodeshortName                                   | String  | True     |                                  | No         |             |
| WorkArrangementCodelongName                                    | String  | True     |                                  | No         |             |
| StandardHoursQuality                                           | String  | True     |                                  | No         |             |
| StandardHoursCodeValue                                         | Integer | True     |                                  | No         |             |
| StandardHoursCodeshortName                                     | String  | True     |                                  | No         |             |
| StandardHoursCodelongName                                      | String  | True     |                                  | No         |             |
| FullTimeEquivalenceRatio                                       | Integer | True     |                                  | No         |             |
| HomeWorkLocationCodeValue                                      | String  | True     |                                  | No         |             |
| HomeWorkLocationCodeshortName                                  | String  | True     |                                  | No         |             |
| HomeWorkLocationCodelongName                                   | String  | True     |                                  | No         |             |
| HomeWorkLocationAddressScriptCodeValue                         | String  | True     |                                  | No         |             |
| HomeWorkLocationAddressScriptCodeshortName                     | String  | True     |                                  | No         |             |
| HomeWorkLocationAddressScriptCodelongName                      | String  | True     |                                  | No         |             |
| HomeWorkLocationAddresslineFour                                | String  | True     |                                  | No         |             |
| HomeWorkLocationAddresslineFive                                | String  | True     |                                  | No         |             |
| HomeWorkLocationAddressbuildingNumber                          | String  | True     |                                  | No         |             |
| HomeWorkLocationAddressbuildingName                            | String  | True     |                                  | No         |             |
| HomeWorkLocationAddressblockName                               | String  | True     |                                  | No         |             |
| HomeWorkLocationAddressstreetName                              | String  | True     |                                  | No         |             |
| HomeWorkLocationAddressstreetTypeCodeValue                     | String  | True     |                                  | No         |             |
| HomeWorkLocationAddressstreetTypeCodeshortName                 | String  | True     |                                  | No         |             |
| HomeWorkLocationAddressstreetTypeCodelongName                  | String  | True     |                                  | No         |             |
| HomeWorkLocationAddressunit                                    | String  | True     |                                  | No         |             |
| HomeWorkLocationAddressfloor                                   | String  | True     |                                  | No         |             |
| HomeWorkLocationAddressstairCase                               | String  | True     |                                  | No         |             |
| HomeWorkLocationAddressdoor                                    | String  | True     |                                  | No         |             |
| HomeWorkLocationAddresspostOfficeBox                           | String  | True     |                                  | No         |             |
| HomeWorkLocationAddressdeliveryPoint                           | String  | True     |                                  | No         |             |
| HomeWorkLocationAddressplotID                                  | String  | True     |                                  | No         |             |
| HomeWorkLocationAddresscountrySubdivisionLevel2Value           | String  | True     |                                  | No         |             |
| HomeWorkLocationAddresscountrySubdivisionLevel2shortName       | String  | True     |                                  | No         |             |
| HomeWorkLocationAddresscountrySubdivisionLevel2longName        | String  | True     |                                  | No         |             |
| HomeWorkLocationAddresscountrySubdivisionLevel2subdivisionType | String  | True     |                                  | No         |             |
| HomeWorkLocationAddressnameCodeValue                           | String  | True     |                                  | No         |             |
| HomeWorkLocationAddressnameCodeshortName                       | String  | True     |                                  | No         |             |
| HomeWorkLocationAddressnameCodelongName                        | String  | True     |                                  | No         |             |
| HomeWorkLocationAddressattentionOfName                         | String  | True     |                                  | No         |             |
| HomeWorkLocationAddresscareOfName                              | String  | True     |                                  | No         |             |
| HomeWorkLocationAddresslineOne                                 | String  | True     |                                  | No         |             |
| HomeWorkLocationAddresslineTwo                                 | String  | True     |                                  | No         |             |
| HomeWorkLocationAddresslineThree                               | String  | True     |                                  | No         |             |
| HomeWorkLocationAddresscountrySubdivisionLevel1Value           | String  | True     |                                  | No         |             |
| HomeWorkLocationAddresscountrySubdivisionLevel1shortName       | String  | True     |                                  | No         |             |
| HomeWorkLocationAddresscountrySubdivisionLevel1longName        | String  | True     |                                  | No         |             |
| HomeWorkLocationAddresscountrySubdivisionLevel1subdivisionType | String  | True     |                                  | No         |             |
| HomeWorkLocationAddresscountryCode                             | String  | True     |                                  | No         |             |
| HomeWorkLocationAddresspostalCode                              | String  | True     |                                  | No         |             |
| HomeWorkLocationAddressgeoCoordinateLatitude                   | Double  | True     |                                  | No         |             |
| HomeWorkLocationAddressgeoCoordinateLongitude                  | Double  | True     |                                  | No         |             |
| RemunerationBasisCodeValue                                     | String  | True     |                                  | No         |             |
| RemunerationBasisCodeshortName                                 | String  | True     |                                  | No         |             |
| RemunerationBasisCodelongName                                  | String  | True     |                                  | No         |             |
| PayCycleCodeValue                                              | String  | True     |                                  | No         |             |
| PayCycleCodeshortName                                          | String  | True     |                                  | No         |             |
| PayCycleCodelongName                                           | String  | True     |                                  | No         |             |
| StandardPayPeriodHourshoursQuantity                            | Integer | True     |                                  | No         |             |
| StandardPayPeriodHoursCodeValue                                | String  | True     |                                  | No         |             |
| StandardPayPeriodHoursCodeshortName                            | String  | True     |                                  | No         |             |
| StandardPayPeriodHoursCodelongName                             | String  | True     |                                  | No         |             |
| BaseRemunerationhourlyRateAmountcodeValue                      | String  | True     |                                  | No         |             |
| BaseRemunerationhourlyRateAmountshortName                      | String  | True     |                                  | No         |             |
| BaseRemunerationhourlyRateAmountlongName                       | String  | True     |                                  | No         |             |
| BaseRemunerationhourlyRateAmountValue                          | String  | True     |                                  | No         |             |
| BaseRemunerationhourlyRateAmountCurrencyCode                   | String  | True     |                                  | No         |             |
| BaseRemunerationdailyRateAmountcodeValue                       | String  | True     |                                  | No         |             |
| BaseRemunerationdailyRateAmountshortName                       | String  | True     |                                  | No         |             |
| BaseRemunerationdailyRateAmountlongName                        | String  | True     |                                  | No         |             |
| BaseRemunerationdailyRateAmountValue                           | String  | True     |                                  | No         |             |
| BaseRemunerationdailyRateAmountCurrencyCode                    | String  | True     |                                  | No         |             |
| BaseRemunerationweeklyRateAmountcodeValue                      | String  | True     |                                  | No         |             |
| BaseRemunerationweeklyRateAmountshortName                      | String  | True     |                                  | No         |             |
| BaseRemunerationweeklyRateAmountlongName                       | String  | True     |                                  | No         |             |
| BaseRemunerationweeklyRateAmountValue                          | String  | True     |                                  | No         |             |
| BaseRemunerationweeklyRateAmountCurrencyCode                   | String  | True     |                                  | No         |             |
| BaseRemunerationbiweeklyRateAmountcodeValue                    | String  | True     |                                  | No         |             |
| BaseRemunerationbiweeklyRateAmountshortName                    | String  | True     |                                  | No         |             |
| BaseRemunerationbiweeklyRateAmountlongName                     | String  | True     |                                  | No         |             |
| BaseRemunerationbiweeklyRateAmountValue                        | String  | True     |                                  | No         |             |
| BaseRemunerationbiweeklyRateAmountCurrencyCode                 | String  | True     |                                  | No         |             |
| BaseRemunerationsemiMonthlyRateAmountcodeValue                 | String  | True     |                                  | No         |             |
| BaseRemunerationsemiMonthlyRateAmountshortName                 | String  | True     |                                  | No         |             |
| BaseRemunerationsemiMonthlyRateAmountlongName                  | String  | True     |                                  | No         |             |
| BaseRemunerationsemiMonthlyRateAmountValue                     | String  | True     |                                  | No         |             |
| BaseRemunerationsemiMonthlyRateAmountCurrencyCode              | String  | True     |                                  | No         |             |
| BaseRemunerationmonthlyRateAmountcodeValue                     | String  | True     |                                  | No         |             |
| BaseRemunerationmonthlyRateAmountshortName                     | String  | True     |                                  | No         |             |
| BaseRemunerationmonthlyRateAmountlongName                      | String  | True     |                                  | No         |             |
| BaseRemunerationmonthlyRateAmountValue                         | String  | True     |                                  | No         |             |
| BaseRemunerationmonthlyRateAmountCurrencyCode                  | String  | True     |                                  | No         |             |
| BaseRemunerationannualRateAmountcodeValue                      | String  | True     |                                  | No         |             |
| BaseRemunerationannualRateAmountshortName                      | String  | True     |                                  | No         |             |
| BaseRemunerationannualRateAmountlongName                       | String  | True     |                                  | No         |             |
| BaseRemunerationannualRateAmountValue                          | String  | True     |                                  | No         |             |
| BaseRemunerationannualRateAmountCurrencyCode                   | String  | True     |                                  | No         |             |
| BaseRemunerationpayPeriodRateAmountcodeValue                   | String  | True     |                                  | No         |             |
| BaseRemunerationpayPeriodRateAmountshortName                   | String  | True     |                                  | No         |             |
| BaseRemunerationpayPeriodRateAmountlongName                    | String  | True     |                                  | No         |             |
| BaseRemunerationpayPeriodRateAmountValue                       | String  | True     |                                  | No         |             |
| BaseRemunerationpayPeriodRateAmountCurrencyCode                | String  | True     |                                  | No         |             |
| BaseRemunerationcommissionRatePercentagecodeValue              | String  | True     |                                  | No         |             |
| BaseRemunerationcommissionRatePercentageshortName              | String  | True     |                                  | No         |             |
| BaseRemunerationcommissionRatePercentagelongName               | String  | True     |                                  | No         |             |
| BaseRemunerationcommissionRatePercentageValue                  | String  | True     |                                  | No         |             |
| BaseRemunerationcommissionRatePercentagebaseUnitCodeValue      | String  | True     |                                  | No         |             |
| BaseRemunerationcommissionRatePercentageCurrencyCodeshortName  | String  | True     |                                  | No         |             |
| BaseRemunerationcommissionRatePercentageCurrencyCodelongName   | String  | True     |                                  | No         |             |
| BaseRemunerationeffectiveDate                                  | Date    | True     |                                  | No         |             |
| PayrollProcessingStatusCodecodeValue                           | String  | True     |                                  | No         |             |
| PayrollProcessingStatusCodeshortName                           | String  | True     |                                  | No         |             |
| PayrollProcessingStatusCodelongName                            | String  | True     |                                  | No         |             |
| PayrollProcessingStatusCodeEffectiveDate                       | Date    | True     |                                  | No         |             |
| PayrollGroupCode                                               | String  | True     |                                  | No         |             |
| PayrollFileNumber                                              | String  | True     |                                  | No         |             |
| PayrollRegionCode                                              | String  | True     |                                  | No         |             |
| PayScaleCodecodeValue                                          | String  | True     |                                  | No         |             |
| PayScaleCodeshortName                                          | String  | True     |                                  | No         |             |
| PayScaleCodelongName                                           | String  | True     |                                  | No         |             |
| PayGradeCodecodeValue                                          | String  | True     |                                  | No         |             |
| PayGradeCodeshortName                                          | String  | True     |                                  | No         |             |
| PayGradeCodelongName                                           | String  | True     |                                  | No         |             |
| PayGradePayRangeminimumRateamountValue                         | String  | True     |                                  | No         |             |
| PayGradePayRangeminimumRatecurrencyCode                        | String  | True     |                                  | No         |             |
| PayGradePayRangeminimumRateUnitCodeValue                       | String  | True     |                                  | No         |             |
| PayGradePayRangeminimumRateUnitshortName                       | String  | True     |                                  | No         |             |
| PayGradePayRangeminimumRateUnitlongName                        | String  | True     |                                  | No         |             |
| PayGradePayRangeminimumRateBaseUnitCodeValue                   | String  | True     |                                  | No         |             |
| PayGradePayRangeminimumRateBaseUnitshortName                   | String  | True     |                                  | No         |             |
| PayGradePayRangeminimumRateBaseUnitlongName                    | String  | True     |                                  | No         |             |
| PayGradePayRangeminimumRatebaseMultiplierValue                 | Integer | True     |                                  | No         |             |
| PayGradePayRangemedianRateamountValue                          | String  | True     |                                  | No         |             |
| PayGradePayRangemedianRatecurrencyCode                         | String  | True     |                                  | No         |             |
| PayGradePayRangemedianRateUnitCodeValue                        | String  | True     |                                  | No         |             |
| PayGradePayRangemedianRateUnitshortName                        | String  | True     |                                  | No         |             |
| PayGradePayRangemedianRateBaseUnitCodeValue                    | String  | True     |                                  | No         |             |
| PayGradePayRangemedianRateBaseUnitshortName                    | String  | True     |                                  | No         |             |
| PayGradePayRangemedianRateBaseUnitlongName                     | String  | True     |                                  | No         |             |
| PayGradePayRangemedianRatebaseMultiplierValue                  | Integer | True     |                                  | No         |             |
| PayGradePayRangemaximumRateamountValue                         | String  | True     |                                  | No         |             |
| PayGradePayRangemaximumRatecurrencyCode                        | String  | True     |                                  | No         |             |
| PayGradePayRangemaximumRateUnitCodeValue                       | String  | True     |                                  | No         |             |
| PayGradePayRangemaximumRateUnitshortName                       | String  | True     |                                  | No         |             |
| PayGradePayRangemaximumRateUnitlongName                        | String  | True     |                                  | No         |             |
| PayGradePayRangemaximumRateBaseUnitCodeValue                   | String  | True     |                                  | No         |             |
| PayGradePayRangemaximumRateBaseUnitshortName                   | String  | True     |                                  | No         |             |
| PayGradePayRangemaximumRateBaseUnitlongName                    | String  | True     |                                  | No         |             |
| PayGradePayRangemaximumRatebaseMultiplierValue                 | Integer | True     |                                  | No         |             |
| CompaRatio                                                     | Double  | True     |                                  | No         |             |
| PayGradeStepCodeValue                                          | String  | True     |                                  | No         |             |
| PayGradeStepshortName                                          | String  | True     |                                  | No         |             |
| PayGradeSteplongName                                           | String  | True     |                                  | No         |             |
| PayGradeStepPayRateamountValue                                 | String  | True     |                                  | No         |             |
| PayGradeStepPayRatecurrencyCode                                | String  | True     |                                  | No         |             |
| PayGradeStepPayRateUnitCodeValue                               | String  | True     |                                  | No         |             |
| PayGradeStepPayRateUnitshortName                               | String  | True     |                                  | No         |             |
| PayGradeStepPayRateUnitlongName                                | String  | True     |                                  | No         |             |
| PayGradeStepPayRateBaseUnitCodeValue                           | String  | True     |                                  | No         |             |
| PayGradeStepPayRateBaseUnitshortName                           | String  | True     |                                  | No         |             |
| PayGradeStepPayRateBaseUnitlongName                            | String  | True     |                                  | No         |             |
| PayGradeStepPayRatebaseMultiplierValue                         | Integer | True     |                                  | No         |             |
| NextPayGradeStepDate                                           | Date    | True     |                                  | No         |             |
| MinimumPayGradeStepDuration                                    | String  | True     |                                  | No         |             |
| GeographicPayDifferentialCodeValue                             | String  | True     |                                  | No         |             |
| GeographicPayDifferentialshortName                             | String  | True     |                                  | No         |             |
| GeographicPayDifferentiallongName                              | String  | True     |                                  | No         |             |
| GeographicPayDifferentialPercentage                            | Double  | True     |                                  | No         |             |
| ItemID                                                         | String  | True     |                                  | No         |             |
| EffectiveDate                                                  | Date    | True     |                                  | No         |             |
| FromDate                                                       | Date    | True     |                                  | No         |             |
| ThruDate                                                       | Date    | True     |                                  | No         |             |
| HistoryEventID                                                 | String  | True     |                                  | No         |             |
| HistoryEventNameCodeValue                                      | String  | True     |                                  | No         |             |
| HistoryEventNameshortName                                      | String  | True     |                                  | No         |             |
| HistoryEventNamelongName                                       | String  | True     |                                  | No         |             |
| HistoryReasonCodeValue                                         | String  | True     |                                  | No         |             |
| HistoryReasonshortName                                         | String  | True     |                                  | No         |             |
| HistoryReasonlongName                                          | String  | True     |                                  | No         |             |
| HistoryEventActorId                                            | String  | True     |                                  | No         |             |
| HistoryEventActorCodeValue                                     | String  | True     |                                  | No         |             |
| HistoryEventActorshortName                                     | String  | True     |                                  | No         |             |
| HistoryEventActorlongName                                      | String  | True     |                                  | No         |             |
| HistoryEventActorassociateOID                                  | String  | True     |                                  | No         |             |
| HistoryEventActorpersonOID                                     | String  | True     |                                  | No         |             |
| HistoryEventActorformattedName                                 | String  | True     |                                  | No         |             |
| HistoryEventActordeviceID                                      | String  | True     |                                  | No         |             |
| HistoryEventActorlatitude                                      | Double  | True     |                                  | No         |             |
| HistoryEventActorlongitude                                     | Double  | True     |                                  | No         |             |
| HistoryEventActordeviceUserAgentID                             | String  | True     |                                  | No         |             |
| WorkAssignmentID                                               | String  | True     |                                  | No         |             |
| AssociateOID                                                   | String  | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentHistoryAdditionalRemunerations

| Name                          | Type    | ReadOnly | References                       | FilterOnly | Description |
| ----------------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| TypeCodeValue                 | String  | True     |                                  | No         |             |
| TypeCodeCodeshortName         | String  | True     |                                  | No         |             |
| TypeCodeCodelongName          | String  | True     |                                  | No         |             |
| IntervalCodeCodeValue         | String  | True     |                                  | No         |             |
| IntervalCodeCodeCodeshortName | String  | True     |                                  | No         |             |
| IntervalCodeCodeCodelongName  | String  | True     |                                  | No         |             |
| NameCodeCodeValue             | String  | True     |                                  | No         |             |
| NameCodeCodeCodeshortName     | String  | True     |                                  | No         |             |
| NameCodeCodeCodelongName      | String  | True     |                                  | No         |             |
| RateAmountValue               | Integer | True     |                                  | No         |             |
| RateCurrencyCode              | String  | True     |                                  | No         |             |
| RateUnitCode                  | String  | True     |                                  | No         |             |
| RateshortName                 | String  | True     |                                  | No         |             |
| RateLongName                  | String  | True     |                                  | No         |             |
| RateBaseUnitCode              | String  | True     |                                  | No         |             |
| RateBaseshortName             | String  | True     |                                  | No         |             |
| RateBaseLongName              | String  | True     |                                  | No         |             |
| BaseMultiplierValue           | Integer | True     |                                  | No         |             |
| ItemID                        | String  | True     |                                  | No         |             |
| EffectiveDate                 | Date    | True     |                                  | No         |             |
| AssociateOID                  | String  | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentHistoryAssignedOrganizationalUnits

| Name              | Type   | ReadOnly | References                       | FilterOnly | Description |
| ----------------- | ------ | -------- | -------------------------------- | ---------- | ----------- |
| NameCodeValue     | String | True     |                                  | No         |             |
| NameCodeshortName | String | True     |                                  | No         |             |
| NameCodelongName  | String | True     |                                  | No         |             |
| TypeCodeValue     | String | True     |                                  | No         |             |
| TypeCodeshortName | String | True     |                                  | No         |             |
| TypeCodelongName  | String | True     |                                  | No         |             |
| itemID            | String | True     |                                  | No         |             |
| AssociateOID      | String | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentHistoryAssignedWorkLocations

| Name                                     | Type    | ReadOnly | References                       | FilterOnly | Description |
| ---------------------------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID                             | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| AddressScriptCode                        | String  | True     |                                  | No         |             |
| AddressShortName                         | String  | True     |                                  | No         |             |
| AddressLongName                          | String  | True     |                                  | No         |             |
| AddressLineFour                          | String  | True     |                                  | No         |             |
| AddressLineFive                          | String  | True     |                                  | No         |             |
| AddressBuildingNumber                    | String  | True     |                                  | No         |             |
| AddressBuildingName                      | String  | True     |                                  | No         |             |
| AddressBlockName                         | String  | True     |                                  | No         |             |
| AddressStreetName                        | String  | True     |                                  | No         |             |
| AddressStreetTypeCode                    | String  | True     |                                  | No         |             |
| AddressStreetTypeShortName               | String  | True     |                                  | No         |             |
| AddressStreetTypeLongName                | String  | True     |                                  | No         |             |
| AddressUnit                              | Integer | True     |                                  | No         |             |
| AddressFloor                             | String  | True     |                                  | No         |             |
| AddressStairCase                         | String  | True     |                                  | No         |             |
| AddressDoor                              | String  | True     |                                  | No         |             |
| AddressPostOfficeBox                     | String  | True     |                                  | No         |             |
| AddressDeliveryPoint                     | String  | True     |                                  | No         |             |
| AddressPlotID                            | String  | True     |                                  | No         |             |
| AddressCountrySubdivisionLevel2          | String  | True     |                                  | No         |             |
| AddressCountrySubdivisionLevel2ShortName | String  | True     |                                  | No         |             |
| AddressCountrySubdivisionLevel2LongName  | String  | True     |                                  | No         |             |
| AddressCountrySubdivisionLevel2Type      | String  | True     |                                  | No         |             |
| AddressCountrySubdivisionLevel1          | String  | True     |                                  | No         |             |
| AddressCountrySubdivisionShortName       | String  | True     |                                  | No         |             |
| AddressCountrySubdivisionLongName        | String  | True     |                                  | No         |             |
| AddressCountrySubdivisionType            | String  | True     |                                  | No         |             |
| AddressNameCode                          | String  | True     |                                  | No         |             |
| AddressNameShortName                     | String  | True     |                                  | No         |             |
| AddressNameLongName                      | String  | True     |                                  | No         |             |
| AddressAttentionOfName                   | String  | True     |                                  | No         |             |
| AddressCareOfName                        | String  | True     |                                  | No         |             |
| AddressLineOne                           | String  | True     |                                  | No         |             |
| AddressLineTwo                           | String  | True     |                                  | No         |             |
| AddressLineThree                         | String  | True     |                                  | No         |             |
| AddressCityName                          | String  | True     |                                  | No         |             |
| AddressCountryCode                       | String  | True     |                                  | No         |             |
| AddressPostalCode                        | String  | True     |                                  | No         |             |
| AddressLatitude                          | Double  | True     |                                  | No         |             |
| AddressLongitude                         | Double  | True     |                                  | No         |             |
| NameCode                                 | String  | True     |                                  | No         |             |
| NameShortName                            | String  | True     |                                  | No         |             |
| NameLongName                             | String  | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentHistoryCommunicationsEmails

| Name              | Type   | ReadOnly | References                       | FilterOnly | Description |
| ----------------- | ------ | -------- | -------------------------------- | ---------- | ----------- |
| EmailUri          | String | True     |                                  | No         |             |
| ItemID            | String | True     |                                  | No         |             |
| NameCodeCodeValue | String | True     |                                  | No         |             |
| NameCodeLongName  | String | True     |                                  | No         |             |
| NameCodeShortName | String | True     |                                  | No         |             |
| AssociateOID      | String | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentHistoryCommunicationsFaxes

| Name               | Type   | ReadOnly | References                       | FilterOnly | Description |
| ------------------ | ------ | -------- | -------------------------------- | ---------- | ----------- |
| Access             | String | True     |                                  | No         |             |
| AreaDialing        | String | True     |                                  | No         |             |
| CountryDialing     | String | True     |                                  | No         |             |
| DialNumber         | String | True     |                                  | No         |             |
| Extension          | String | True     |                                  | No         |             |
| FormattedNumber    | String | True     |                                  | No         |             |
| ItemID             | String | True     |                                  | No         |             |
| NameCode.codeValue | String | True     |                                  | No         |             |
| NameCode.longName  | String | True     |                                  | No         |             |
| NameCode.shortName | String | True     |                                  | No         |             |
| AssociateOID       | String | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentHistoryCommunicationsInstantMessages

| Name               | Type   | ReadOnly | References                       | FilterOnly | Description |
| ------------------ | ------ | -------- | -------------------------------- | ---------- | ----------- |
| ItemID             | String | True     |                                  | No         |             |
| NameCode.codeValue | String | True     |                                  | No         |             |
| NameCode.longName  | String | True     |                                  | No         |             |
| NameCode.shortName | String | True     |                                  | No         |             |
| Uri                | String | True     |                                  | No         |             |
| AssociateOID       | String | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentHistoryCommunicationsInternetAddresses

| Name               | Type   | ReadOnly | References                       | FilterOnly | Description |
| ------------------ | ------ | -------- | -------------------------------- | ---------- | ----------- |
| ItemID             | String | True     |                                  | No         |             |
| NameCode.codeValue | String | True     |                                  | No         |             |
| NameCode.longName  | String | True     |                                  | No         |             |
| NameCode.shortName | String | True     |                                  | No         |             |
| Uri                | String | True     |                                  | No         |             |
| AssociateOID       | String | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentHistoryCommunicationsLandlines

| Name               | Type   | ReadOnly | References                       | FilterOnly | Description |
| ------------------ | ------ | -------- | -------------------------------- | ---------- | ----------- |
| Access             | String | True     |                                  | No         |             |
| AreaDialing        | String | True     |                                  | No         |             |
| CountryDialing     | String | True     |                                  | No         |             |
| DialNumber         | String | True     |                                  | No         |             |
| Extension          | String | True     |                                  | No         |             |
| FormattedNumber    | String | True     |                                  | No         |             |
| ItemID             | String | True     |                                  | No         |             |
| NameCode.codeValue | String | True     |                                  | No         |             |
| NameCode.longName  | String | True     |                                  | No         |             |
| NameCode.shortName | String | True     |                                  | No         |             |
| AssociateOID       | String | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentHistoryCommunicationsMobiles

| Name               | Type   | ReadOnly | References                       | FilterOnly | Description |
| ------------------ | ------ | -------- | -------------------------------- | ---------- | ----------- |
| Access             | String | True     |                                  | No         |             |
| AreaDialing        | String | True     |                                  | No         |             |
| CountryDialing     | String | True     |                                  | No         |             |
| DialNumber         | String | True     |                                  | No         |             |
| Extension          | String | True     |                                  | No         |             |
| FormattedNumber    | String | True     |                                  | No         |             |
| ItemID             | String | True     |                                  | No         |             |
| NameCode.codeValue | String | True     |                                  | No         |             |
| NameCode.longName  | String | True     |                                  | No         |             |
| NameCode.shortName | String | True     |                                  | No         |             |
| AssociateOID       | String | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentHistoryCommunicationsPagers

| Name               | Type   | ReadOnly | References                       | FilterOnly | Description |
| ------------------ | ------ | -------- | -------------------------------- | ---------- | ----------- |
| Access             | String | True     |                                  | No         |             |
| AreaDialing        | String | True     |                                  | No         |             |
| CountryDialing     | String | True     |                                  | No         |             |
| DialNumber         | String | True     |                                  | No         |             |
| Extension          | String | True     |                                  | No         |             |
| FormattedNumber    | String | True     |                                  | No         |             |
| ItemID             | String | True     |                                  | No         |             |
| NameCode.codeValue | String | True     |                                  | No         |             |
| NameCode.longName  | String | True     |                                  | No         |             |
| NameCode.shortName | String | True     |                                  | No         |             |
| AssociateOID       | String | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentHistoryCommunicationsSocialNetworks

| Name               | Type   | ReadOnly | References                       | FilterOnly | Description |
| ------------------ | ------ | -------- | -------------------------------- | ---------- | ----------- |
| ItemID             | String | True     |                                  | No         |             |
| NameCode.codeValue | String | True     |                                  | No         |             |
| NameCode.longName  | String | True     |                                  | No         |             |
| NameCode.shortName | String | True     |                                  | No         |             |
| Uri                | String | True     |                                  | No         |             |
| AssociateOID       | String | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentHistoryHomeOrganizationalUnits

| Name              | Type   | ReadOnly | References                       | FilterOnly | Description |
| ----------------- | ------ | -------- | -------------------------------- | ---------- | ----------- |
| NameCodeValue     | String | True     |                                  | No         |             |
| NameCodeshortName | String | True     |                                  | No         |             |
| NameCodelongName  | String | True     |                                  | No         |             |
| TypeCodeValue     | String | True     |                                  | No         |             |
| TypeCodeshortName | String | True     |                                  | No         |             |
| TypeCodelongName  | String | True     |                                  | No         |             |
| itemID            | String | True     |                                  | No         |             |
| AssociateOID      | String | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentHistoryIndustryClassifications

| Name                        | Type   | ReadOnly | References                       | FilterOnly | Description |
| --------------------------- | ------ | -------- | -------------------------------- | ---------- | ----------- |
| nameCodeValue               | String | True     |                                  | No         |             |
| nameCodeshortName           | String | True     |                                  | No         |             |
| nameCodelongName            | String | True     |                                  | No         |             |
| classificationCodeValue     | String | True     |                                  | No         |             |
| classificationCodeshortName | String | True     |                                  | No         |             |
| classificationCodelongName  | String | True     |                                  | No         |             |
| itemID                      | String | True     |                                  | No         |             |
| AssociateOID                | String | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentHistoryOccupationalClassifications

| Name                        | Type   | ReadOnly | References                       | FilterOnly | Description |
| --------------------------- | ------ | -------- | -------------------------------- | ---------- | ----------- |
| nameCodeValue               | String | True     |                                  | No         |             |
| nameCodeshortName           | String | True     |                                  | No         |             |
| nameCodelongName            | String | True     |                                  | No         |             |
| classificationCodeValue     | String | True     |                                  | No         |             |
| classificationCodeshortName | String | True     |                                  | No         |             |
| classificationCodelongName  | String | True     |                                  | No         |             |
| itemID                      | String | True     |                                  | No         |             |
| AssociateOID                | String | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentHistoryReport

| Name                  | Type   | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------ | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID          | String | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerIDValue         | String | True     | [Workers.WorkerID](#workers)     | No         |             |
| WorkerIDschemeCode    | String | True     |                                  | No         |             |
| WorkerIDShortName     | String | True     |                                  | No         |             |
| WorkerIDLongName      | String | True     |                                  | No         |             |
| WorkerGivenName       | String | True     |                                  | No         |             |
| WorkerMiddleName      | String | True     |                                  | No         |             |
| WorkerFamilyName1     | String | True     |                                  | No         |             |
| WorkerFamilyName2     | String | True     |                                  | No         |             |
| WorkerFormattedName   | String | True     |                                  | No         |             |
| RelationshipCode      | String | True     |                                  | No         |             |
| RelationshipShortName | String | True     |                                  | No         |             |
| RelationshipLongName  | String | True     |                                  | No         |             |
| PositionID            | String | True     |                                  | No         |             |
| PositionTitle         | String | True     |                                  | No         |             |
| ItemID                | String | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkAssignmentHistoryWorkerGroups

| Name               | Type   | ReadOnly | References                       | FilterOnly | Description |
| ------------------ | ------ | -------- | -------------------------------- | ---------- | ----------- |
| nameCodeValue      | String | True     |                                  | No         |             |
| nameCodeshortName  | String | True     |                                  | No         |             |
| nameCodelongName   | String | True     |                                  | No         |             |
| GroupCodeValue     | String | True     |                                  | No         |             |
| GroupCodeshortName | String | True     |                                  | No         |             |
| GroupCodelongName  | String | True     |                                  | No         |             |
| itemID             | String | True     |                                  | No         |             |
| AssociateOID       | String | True     | [Workers.AssociateOID](#workers) | No         |             |

[Return to Top](#objects-supported)

## WorkerDemographics

| Name                                  | Type    | ReadOnly | References                       | FilterOnly | Description                                                  |
| ------------------------------------- | ------- | -------- | -------------------------------- | ---------- | ------------------------------------------------------------ |
| AssociateOID [KEY]                    | String  | True     | [Workers.AssociateOID](#workers) | No         | Associate OID of Worker Demographics                         |
| WorkerID                              | String  | True     | [Workers.WorkerID](#workers)     | No         | WorkerID of Worker Demographicsof Worker Demographics        |
| GivenName                             | String  | True     |                                  | No         | GivenName of Worker Demographics                             |
| FamilyName                            | String  | True     |                                  | No         | FamilyName of Worker Demographics                            |
| AddressCode                           | String  | True     |                                  | No         | AddressCode of Worker Demographics                           |
| AddressShortName                      | String  | True     |                                  | No         | AddressShortName of Worker Demographics                      |
| AddressLineOne                        | String  | True     |                                  | No         | AddressLineOne of Worker Demographics                        |
| CityName                              | String  | True     |                                  | No         | CityName of Worker Demographics                              |
| CountrySubdivisionLevelCode           | String  | True     |                                  | No         | CountrySubdivisionLevelCode of Worker Demographics           |
| CountrySubdivisionType                | String  | True     |                                  | No         | CountrySubdivisionType of Worker Demographics                |
| CountrySubdivisionShortName           | String  | True     |                                  | No         | CountrySubdivisionShortName of Worker Demographics           |
| AddressCountryCode                    | String  | True     |                                  | No         | AddressCountryCode of Worker Demographics                    |
| AddressPostalCode                     | String  | True     |                                  | No         | AddressPostalCode of Worker Demographics                     |
| CommunicationLandlines                | String  | True     |                                  | No         | CommunicationLandlines of Worker Demographics                |
| CommunicationMobiles                  | String  | True     |                                  | No         | CommunicationMobiles of Worker Demographics                  |
| CommunicationFaxes                    | String  | True     |                                  | No         | CommunicationFaxes of Worker Demographics                    |
| CommunicationPagers                   | String  | True     |                                  | No         | CommunicationPagers of Worker Demographics                   |
| CommunicationEmails                   | String  | True     |                                  | No         | CommunicationEmails of Worker Demographics                   |
| GenderCode                            | String  | True     |                                  | No         | GenderCode of Worker Demographics                            |
| GenderCodeShortName                   | String  | True     |                                  | No         | GenderCodeShortName of Worker Demographics                   |
| MaritalStatusCode                     | String  | True     |                                  | No         | MaritalStatusCode of Worker Demographics                     |
| MaritalStatusShortName                | String  | True     |                                  | No         | MaritalStatusShortName of Worker Demographics                |
| DisabledIndicatior                    | Boolean | True     |                                  | No         | DisabledIndicatior of Worker Demographics                    |
| BirthName                             | String  | True     |                                  | No         | BirthName of Worker Demographics                             |
| OtherPersonalAddresses                | String  | True     |                                  | No         | OtherPersonalAddresses of Worker Demographics                |
| RaceCodeIdentificationMethodCode      | String  | True     |                                  | No         | RaceCodeIdentificationMethodCode of Worker Demographics      |
| RaceCodeIdentificationMethodShortName | String  | True     |                                  | No         | RaceCodeIdentificationMethodShortName of Worker Demographics |
| RaceCodeShortName                     | String  | True     |                                  | No         | RaceCodeShortName of Worker Demographics                     |
| RaceCode                              | String  | True     |                                  | No         | RaceCode of Worker Demographics                              |
| HireDate                              | Date    | True     |                                  | No         | HireDate of Worker Demographics                              |
| WorkerStatusCode                      | String  | True     |                                  | No         | WorkerStatusCode of Worker Demographics                      |
| BusinessCommunicationLandlines        | String  | True     |                                  | No         | BusinessCommunicationLandlines of Worker Demographics        |
| BusinessCommunicationMobiles          | String  | True     |                                  | No         | BusinessCommunicationMobiles of Worker Demographics          |
| BusinessCommunicationFaxes            | String  | True     |                                  | No         | BusinessCommunicationFaxes of Worker Demographics            |
| BusinessCommunicationEmails           | String  | True     |                                  | No         | BusinessCommunicationEmails of Worker Demographics           |
| BusinessCommunicationPagers           | String  | True     |                                  | No         | BusinessCommunicationPagers of Worker Demographics           |
| WorkAssignments                       | String  | True     |                                  | No         | WorkAssignments of Worker Demographics                       |

[Return to Top](#objects-supported)

## Workers

| Name                                                      | Type     | ReadOnly | References                                                        | FilterOnly | Description                                                                                                                                        |
| --------------------------------------------------------- | -------- | -------- | ----------------------------------------------------------------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| AssociateOID [KEY]                                        | String   | True     |                                                                   | No         |                                                                                                                                                    |
| WorkerID                                                  | String   | True     |                                                                   | No         |                                                                                                                                                    |
| WorkAssignments                                           | String   | False    |                                                                   | No         |                                                                                                                                                    |
| WorkerAcquisitionDate                                     | Date     | True     |                                                                   | No         |                                                                                                                                                    |
| WorkerAdjustedServiceDate                                 | Date     | True     |                                                                   | No         |                                                                                                                                                    |
| WorkerExpectedTerminationDate                             | Date     | True     |                                                                   | No         |                                                                                                                                                    |
| WorkerOriginalHireDate                                    | Date     | False    |                                                                   | No         |                                                                                                                                                    |
| WorkerRehireDate                                          | Date     | True     |                                                                   | No         |                                                                                                                                                    |
| WorkerRetirementDate                                      | Date     | True     |                                                                   | No         |                                                                                                                                                    |
| WorkerTerminationDate                                     | Date     | True     |                                                                   | No         |                                                                                                                                                    |
| WorkerStatusEffectiveDate                                 | Date     | True     |                                                                   | No         |                                                                                                                                                    |
| WorkerStatusReasonCode                                    | String   | True     |                                                                   | No         |                                                                                                                                                    |
| WorkerStatusReasonLongName                                | String   | True     |                                                                   | No         |                                                                                                                                                    |
| WorkerStatusReasonShortName                               | String   | True     |                                                                   | No         |                                                                                                                                                    |
| WorkerStatusStatusCode                                    | String   | True     |                                                                   | No         |                                                                                                                                                    |
| WorkerStatusStatusLongName                                | String   | True     |                                                                   | No         |                                                                                                                                                    |
| WorkerStatusStatusShortName                               | String   | True     |                                                                   | No         |                                                                                                                                                    |
| Photos                                                    | String   | True     |                                                                   | No         |                                                                                                                                                    |
| BusinessCommunicationEmails                               | String   | False    |                                                                   | No         |                                                                                                                                                    |
| BusinessCommunicationFaxes                                | String   | False    |                                                                   | No         |                                                                                                                                                    |
| BusinessCommunicationLandlines                            | String   | False    |                                                                   | No         |                                                                                                                                                    |
| BusinessCommunicationMobiles                              | String   | False    |                                                                   | No         |                                                                                                                                                    |
| BusinessCommunicationPagers                               | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonAlternatePreferredNames                             | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonCommunicationEmails                                 | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonCommunicationFaxes                                  | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonCommunicationLandlines                              | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonCommunicationMobiles                                | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonCommunicationPagers                                 | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonDeathDate                                           | Date     | True     |                                                                   | No         |                                                                                                                                                    |
| PersonDeceasedIndicator                                   | Boolean  | True     |                                                                   | No         |                                                                                                                                                    |
| PersonDisabilityIdentificationDeclinedIndicator           | Boolean  | True     |                                                                   | No         |                                                                                                                                                    |
| PersonDisabilityPercentage                                | Integer  | True     |                                                                   | No         |                                                                                                                                                    |
| PersonDisabilityTypeCodes                                 | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonDisabledIndicator                                   | Boolean  | False    |                                                                   | No         |                                                                                                                                                    |
| PersonGenderCode                                          | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonGenderLongName                                      | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonGenderShortName                                     | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonGovernmentIDs                                       | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonHighestEducationLevelCode                           | String   | False    | [HighestEducationLevelCode.CodeValue](#highesteducationlevelcode) | No         |                                                                                                                                                    |
| PersonHighestEducationLevelLongName                       | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonHighestEducationLevelShortName                      | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonIdentityDocuments                                   | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonImmigrationDocuments                                | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressCityName                                | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressCountryCode                             | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressCountrySubdivisionLevel1Code            | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressCountrySubdivisionLevel1LongName        | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressCountrySubdivisionLevel1ShortName       | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressCountrySubdivisionLevel1SubdivisionType | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressCountrySubdivisionLevel2Code            | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressCountrySubdivisionLevel2LongName        | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressCountrySubdivisionLevel2ShortName       | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressCountrySubdivisionLevel2SubdivisionType | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressDeliveryPoint                           | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressLineOne                                 | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressLineTwo                                 | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressLineThree                               | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressNameCodeValue                           | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressNameCodeLongName                        | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressNameCodeShortName                       | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressPostalCode                              | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressSameAsAddressIndicator                  | Boolean  | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressSameAsAddressLinkCanonicalUri           | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressSameAsAddressLinkEncType                | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressSameAsAddressLinkHref                   | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressSameAsAddressLinkMediaType              | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressSameAsAddressLinkMethod                 | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressSameAsAddressLinkPayLoadArguments       | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressSameAsAddressLinkRel                    | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressSameAsAddressLinkSchema                 | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressSameAsAddressLinkTargetSchema           | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalAddressSameAsAddressLinkTitle                  | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalNameFamilyName1                                | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalNameFamilyName1Prefix                          | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalNameFamilyName2                                | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalNameFamilyName2Prefix                          | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalNameFormattedName                              | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalNameGenerationAffixCode                        | String   | False    | [GenerationAffixCode.CodeValue](#generationaffixcode)             | No         |                                                                                                                                                    |
| PersonLegalNameGenerationAffixLongName                    | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonLegalNameGenerationAffixShortName                   | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonLegalNameGivenName                                  | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalNameInitials                                   | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalNameMiddleName                                 | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalNameCode                                       | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalNameLongName                                   | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonLegalNameShortName                                  | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalNameNickName                                   | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalNamePreferredSalutations                       | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalNameQualificationAffixCode                     | String   | False    | [QualificationAffixCode.CodeValue](#qualificationaffixcode)       | No         |                                                                                                                                                    |
| PersonLegalNameQualificationAffixLongName                 | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLegalNameQualificationAffixShortName                | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonLinks                                               | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonMaritalStatusCode                                   | String   | False    | [MaritalStatusCode.CodeValue](#maritalstatuscode)                 | No         |                                                                                                                                                    |
| PersonMaritalStatusEffectiveDateTime                      | Datetime | False    |                                                                   | No         |                                                                                                                                                    |
| PersonMaritalStatusLongName                               | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonMaritalStatusShortName                              | String   | False    | [MaritalStatusCode.ShortName](#maritalstatuscode)                 | No         |                                                                                                                                                    |
| PersonMilitaryClassificationCodes                         | String   | False    |                                                                   | No         | Supported values: Disabled Veteran, Active Duty Wartime or Campaign Badge Veteran, Armed Forces Service Medal Veteran, Recently Separated Veteran. |
| PersonMilitaryDischargeDate                               | Date     | False    |                                                                   | No         |                                                                                                                                                    |
| PersonMilitaryStatusCode                                  | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonMilitaryStatusEffectiveDate                         | Datetime | True     |                                                                   | No         |                                                                                                                                                    |
| PersonMilitaryStatusLongName                              | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonMilitaryStatusShortName                             | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonOtherPersonalAddresses                              | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonPassports                                           | String   | False    |                                                                   | No         |                                                                                                                                                    |
| PersonPreferredNameFamilyName1                            | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonPreferredNameFamilyName1Prefix                      | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonPreferredNameFamilyName2                            | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonPreferredNameFamilyName2Prefix                      | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonPreferredNameFormattedName                          | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonPreferredNameGenerationAffixCode                    | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonPreferredNameGenerationAffixLongName                | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonPreferredNameGenerationAffixShortName               | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonPreferredNameGivenName                              | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonPreferredNameInitials                               | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonPreferredNameMiddleName                             | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonPreferredNameCode                                   | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonPreferredNameLongName                               | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonPreferredNameShortName                              | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonPreferredNameNickName                               | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonPreferredNamePreferredSalutations                   | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonPreferredNameQualificationAffixCode                 | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonPreferredNameQualificationAffixLongName             | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonPreferredNameQualificationAffixShortName            | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonPreferredNameScriptCode                             | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonPreferredNameScriptLongName                         | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonPreferredNameScriptShortName                        | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonPreferredNameTitleAffixCodes                        | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonPreferredNameTitlePrefixCodes                       | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonReligionCode                                        | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonReligionLongName                                    | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonReligionShortName                                   | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonResidencyCountryCodes                               | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonSexualOrientationCode                               | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonSexualOrientationLongName                           | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonSexualOrientationShortName                          | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonSocialInsurancePrograms                             | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonStudentIndicator                                    | Boolean  | True     |                                                                   | No         |                                                                                                                                                    |
| PersonStudentStatusCode                                   | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonStudentStatusEffectiveDate                          | Date     | True     |                                                                   | No         |                                                                                                                                                    |
| PersonStudentStatusLongName                               | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonStudentStatusShortName                              | String   | True     |                                                                   | No         |                                                                                                                                                    |
| PersonTobaccoUserIndicator                                | Boolean  | True     |                                                                   | No         |                                                                                                                                                    |
| PersonWorkAuthorizationDocuments                          | String   | True     |                                                                   | No         |                                                                                                                                                    |
| Links                                                     | String   | True     |                                                                   | No         |                                                                                                                                                    |
| AsOfDate                                                  | Date     | True     |                                                                   | No         |                                                                                                                                                    |
| PayrollGroupCode                                          | String   | False    |                                                                   | Yes        | Insert Only                                                                                                                                        |
| OnboardingTemplateCode                                    | String   | False    |                                                                   | Yes        | Insert Only                                                                                                                                        |
| OnboardingTemplateCodeName                                | String   | False    |                                                                   | Yes        | Insert Only                                                                                                                                        |
| OnboardingStatusCode                                      | String   | False    |                                                                   | Yes        | Insert Only                                                                                                                                        |
| OnboardingStatusCodeName                                  | String   | False    |                                                                   | Yes        | Insert Only                                                                                                                                        |
| HireReasonCode                                            | String   | False    |                                                                   | Yes        | Insert Only                                                                                                                                        |
| HireReasonCodeName                                        | String   | False    |                                                                   | Yes        | Insert Only                                                                                                                                        |

[Return to Top](#objects-supported)

## WorkersBusinessCommunicationEmails

| Name                  | Type    | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID          | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID              | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| EmailUri              | String  | True     |                                  | No         |             |
| ItemID                | String  | True     |                                  | No         |             |
| NameCode              | String  | True     |                                  | No         |             |
| NameCodeLongName      | String  | True     |                                  | No         |             |
| NameCodeShortName     | String  | True     |                                  | No         |             |
| NotificationIndicator | Boolean | True     |                                  | No         |             |
| AsOfDate              | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersBusinessCommunicationFaxes

| Name                  | Type    | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID          | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID              | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| Access                | String  | True     |                                  | No         |             |
| AreaDialing           | String  | True     |                                  | No         |             |
| CountryDialing        | String  | True     |                                  | No         |             |
| DialNumber            | String  | True     |                                  | No         |             |
| Extension             | String  | True     |                                  | No         |             |
| FormattedNumber       | String  | True     |                                  | No         |             |
| ItemID                | String  | True     |                                  | No         |             |
| NameCode              | String  | True     |                                  | No         |             |
| NameCodeLongName      | String  | True     |                                  | No         |             |
| NameCodeShortName     | String  | True     |                                  | No         |             |
| NotificationIndicator | Boolean | True     |                                  | No         |             |
| AsOfDate              | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersBusinessCommunicationLandlines

| Name                  | Type    | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID          | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID              | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| Access                | String  | True     |                                  | No         |             |
| AreaDialing           | String  | True     |                                  | No         |             |
| CountryDialing        | String  | True     |                                  | No         |             |
| DialNumber            | String  | True     |                                  | No         |             |
| Extension             | String  | True     |                                  | No         |             |
| FormattedNumber       | String  | True     |                                  | No         |             |
| ItemID                | String  | True     |                                  | No         |             |
| NameCode              | String  | True     |                                  | No         |             |
| NameCodeLongName      | String  | True     |                                  | No         |             |
| NameCodeShortName     | String  | True     |                                  | No         |             |
| NotificationIndicator | Boolean | True     |                                  | No         |             |
| AsOfDate              | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersBusinessCommunicationMobiles

| Name                  | Type    | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID          | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID              | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| Access                | String  | True     |                                  | No         |             |
| AreaDialing           | String  | True     |                                  | No         |             |
| CountryDialing        | String  | True     |                                  | No         |             |
| DialNumber            | String  | True     |                                  | No         |             |
| Extension             | String  | True     |                                  | No         |             |
| FormattedNumber       | String  | True     |                                  | No         |             |
| ItemID                | String  | True     |                                  | No         |             |
| NameCode              | String  | True     |                                  | No         |             |
| NameCodeLongName      | String  | True     |                                  | No         |             |
| NameCodeShortName     | String  | True     |                                  | No         |             |
| NotificationIndicator | Boolean | True     |                                  | No         |             |
| AsOfDate              | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersBusinessCommunicationPagers

| Name                  | Type    | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID          | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID              | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| Access                | String  | True     |                                  | No         |             |
| AreaDialing           | String  | True     |                                  | No         |             |
| CountryDialing        | String  | True     |                                  | No         |             |
| DialNumber            | String  | True     |                                  | No         |             |
| Extension             | String  | True     |                                  | No         |             |
| FormattedNumber       | String  | True     |                                  | No         |             |
| ItemID                | String  | True     |                                  | No         |             |
| NameCode              | String  | True     |                                  | No         |             |
| NameCodeLongName      | String  | True     |                                  | No         |             |
| NameCodeShortName     | String  | True     |                                  | No         |             |
| NotificationIndicator | Boolean | True     |                                  | No         |             |
| AsOfDate              | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersPersonBirthNamePreferredSalutations

| Name                | Type    | ReadOnly | References                       | FilterOnly | Description |
| ------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID        | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID            | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| SalutationCode      | String  | True     |                                  | No         |             |
| SalutationLongName  | String  | True     |                                  | No         |             |
| SalutationShortName | String  | True     |                                  | No         |             |
| SequenceNumber      | Integer | True     |                                  | No         |             |
| TypeCode            | String  | True     |                                  | No         |             |
| TypeCodeLongName    | String  | True     |                                  | No         |             |
| TypeCodeShortName   | String  | True     |                                  | No         |             |
| AsOfDate            | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersPersonBirthNameTitleAffixCodes

| Name               | Type    | ReadOnly | References                       | FilterOnly | Description |
| ------------------ | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID       | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID           | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| AffixCode          | String  | True     |                                  | No         |             |
| AffixCodeLongName  | String  | True     |                                  | No         |             |
| AffixCodeShortName | String  | True     |                                  | No         |             |
| SequenceNumber     | Integer | True     |                                  | No         |             |
| AsOfDate           | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersPersonBirthNameTitlePrefixCodes

| Name                | Type    | ReadOnly | References                       | FilterOnly | Description |
| ------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID        | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID            | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| PrefixCode          | String  | True     |                                  | No         |             |
| PrefixCodeLongName  | String  | True     |                                  | No         |             |
| PrefixCodeShortName | String  | True     |                                  | No         |             |
| SequenceNumber      | Integer | True     |                                  | No         |             |
| AsOfDate            | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersPersonCommunicationEmails

| Name                  | Type    | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID [KEY]    | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID              | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| EmailUri              | String  | False    |                                  | No         |             |
| ItemID                | String  | True     |                                  | No         |             |
| NameCode              | String  | True     |                                  | No         |             |
| NameCodeLongName      | String  | True     |                                  | No         |             |
| NameCodeShortName     | String  | True     |                                  | No         |             |
| NotificationIndicator | Boolean | True     |                                  | No         |             |
| AsOfDate              | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersPersonCommunicationFaxes

| Name                  | Type    | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID [KEY]    | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID              | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| Access                | String  | False    |                                  | No         |             |
| AreaDialing           | String  | False    |                                  | No         |             |
| CountryDialing        | String  | False    |                                  | No         |             |
| DialNumber            | String  | False    |                                  | No         |             |
| Extension             | String  | False    |                                  | No         |             |
| FormattedNumber       | String  | True     |                                  | No         |             |
| ItemID                | String  | True     |                                  | No         |             |
| NameCode              | String  | True     |                                  | No         |             |
| NameCodeLongName      | String  | True     |                                  | No         |             |
| NameCodeShortName     | String  | True     |                                  | No         |             |
| NotificationIndicator | Boolean | True     |                                  | No         |             |
| AsOfDate              | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersPersonCommunicationLandlines

| Name                  | Type    | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID [KEY]    | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID              | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| Access                | String  | False    |                                  | No         |             |
| AreaDialing           | String  | False    |                                  | No         |             |
| CountryDialing        | String  | False    |                                  | No         |             |
| DialNumber            | String  | False    |                                  | No         |             |
| Extension             | String  | False    |                                  | No         |             |
| FormattedNumber       | String  | True     |                                  | No         |             |
| ItemID                | String  | True     |                                  | No         |             |
| NameCode              | String  | True     |                                  | No         |             |
| NameCodeLongName      | String  | True     |                                  | No         |             |
| NameCodeShortName     | String  | True     |                                  | No         |             |
| NotificationIndicator | Boolean | True     |                                  | No         |             |
| AsOfDate              | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersPersonCommunicationMobiles

| Name                  | Type    | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID [KEY]    | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID              | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| Access                | String  | False    |                                  | No         |             |
| AreaDialing           | String  | False    |                                  | No         |             |
| CountryDialing        | String  | False    |                                  | No         |             |
| DialNumber            | String  | False    |                                  | No         |             |
| Extension             | String  | False    |                                  | No         |             |
| FormattedNumber       | String  | True     |                                  | No         |             |
| ItemID                | String  | True     |                                  | No         |             |
| NameCode              | String  | True     |                                  | No         |             |
| NameCodeLongName      | String  | True     |                                  | No         |             |
| NameCodeShortName     | String  | True     |                                  | No         |             |
| NotificationIndicator | Boolean | True     |                                  | No         |             |
| AsOfDate              | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersPersonCommunicationPagers

| Name                  | Type    | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID [KEY]    | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID              | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| Access                | String  | False    |                                  | No         |             |
| AreaDialing           | String  | False    |                                  | No         |             |
| CountryDialing        | String  | False    |                                  | No         |             |
| DialNumber            | String  | False    |                                  | No         |             |
| Extension             | String  | False    |                                  | No         |             |
| FormattedNumber       | String  | True     |                                  | No         |             |
| ItemID                | String  | True     |                                  | No         |             |
| NameCode              | String  | True     |                                  | No         |             |
| NameCodeLongName      | String  | True     |                                  | No         |             |
| NameCodeShortName     | String  | True     |                                  | No         |             |
| NotificationIndicator | Boolean | True     |                                  | No         |             |
| AsOfDate              | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersPersonGovernmentIDs

| Name                    | Type   | ReadOnly | References                       | FilterOnly | Description |
| ----------------------- | ------ | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID            | String | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID                | String | True     | [Workers.WorkerID](#workers)     | No         |             |
| CountryCode             | String | True     |                                  | No         |             |
| ExpirationDate          | Date   | True     |                                  | No         |             |
| IdValue                 | String | True     |                                  | No         |             |
| ItemID                  | String | True     |                                  | No         |             |
| NameCode                | String | True     |                                  | No         |             |
| NameCodeLongName        | String | True     |                                  | No         |             |
| NameCodeShortName       | String | True     |                                  | No         |             |
| StatusCode              | String | True     |                                  | No         |             |
| StatusCodeEffectiveDate | Date   | True     |                                  | No         |             |
| StatusCodeLongName      | String | True     |                                  | No         |             |
| StatusCodeShortName     | String | True     |                                  | No         |             |
| AsOfDate                | Date   | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersPersonLegalNamePreferredSalutations

| Name                    | Type    | ReadOnly | References                       | FilterOnly | Description |
| ----------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID            | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID                | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| SalutationCode          | String  | True     |                                  | No         |             |
| SalutationCodeLongName  | String  | True     |                                  | No         |             |
| SalutationCodeShortName | String  | True     |                                  | No         |             |
| SequenceNumber          | Integer | True     |                                  | No         |             |
| TypeCode                | String  | True     |                                  | No         |             |
| TypeCodeLongName        | String  | True     |                                  | No         |             |
| TypeCodeShortName       | String  | True     |                                  | No         |             |
| AsOfDate                | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersPersonLegalNameTitleAffixCodes

| Name               | Type    | ReadOnly | References                       | FilterOnly | Description |
| ------------------ | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID       | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID           | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| AffixCode          | String  | True     |                                  | No         |             |
| AffixCodeLongName  | String  | True     |                                  | No         |             |
| AffixCodeShortName | String  | True     |                                  | No         |             |
| SequenceNumber     | Integer | True     |                                  | No         |             |
| AsOfDate           | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersPersonLegalNameTitlePrefixCodes

| Name               | Type    | ReadOnly | References                       | FilterOnly | Description |
| ------------------ | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID       | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID           | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| AffixCode          | String  | True     |                                  | No         |             |
| AffixCodeLongName  | String  | True     |                                  | No         |             |
| AffixCodeShortName | String  | True     |                                  | No         |             |
| SequenceNumber     | Integer | True     |                                  | No         |             |
| AsOfDate           | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersPersonMilitaryClassificationCodes

| Name         | Type   | ReadOnly | References                       | FilterOnly | Description |
| ------------ | ------ | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID | String | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID     | String | True     | [Workers.WorkerID](#workers)     | No         |             |
| CodeValue    | String | True     |                                  | No         |             |
| LongName     | String | True     |                                  | No         |             |
| ShortName    | String | True     |                                  | No         |             |
| AsOfDate     | Date   | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersPhotoLinks

| Name             | Type   | ReadOnly | References                       | FilterOnly | Description |
| ---------------- | ------ | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID     | String | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID         | String | True     | [Workers.WorkerID](#workers)     | No         |             |
| CanonicalUri     | String | True     |                                  | No         |             |
| EncType          | String | True     |                                  | No         |             |
| Href             | String | True     |                                  | No         |             |
| MediaType        | String | True     |                                  | No         |             |
| Method           | String | True     |                                  | No         |             |
| PayLoadArguments | String | True     |                                  | No         |             |
| Rel              | String | True     |                                  | No         |             |
| Schema           | String | True     |                                  | No         |             |
| TargetSchema     | String | True     |                                  | No         |             |
| Title            | String | True     |                                  | No         |             |
| AsOfDate         | Date   | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersPhotos

| Name              | Type   | ReadOnly | References                       | FilterOnly | Description |
| ----------------- | ------ | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID      | String | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID          | String | True     | [Workers.WorkerID](#workers)     | No         |             |
| ItemID            | String | True     |                                  | No         |             |
| Links             | String | True     |                                  | No         |             |
| NameCode          | String | True     |                                  | No         |             |
| NameCodeLongName  | String | True     |                                  | No         |             |
| NameCodeShortName | String | True     |                                  | No         |             |
| AsOfDate          | Date   | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersWorkAssignmentReportsTo

| Name                             | Type   | ReadOnly | References                       | FilterOnly | Description |
| -------------------------------- | ------ | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID                     | String | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID                         | String | True     | [Workers.WorkerID](#workers)     | No         |             |
| ItemID                           | String | True     |                                  | No         |             |
| PositionID                       | String | True     |                                  | No         |             |
| ReportsToAssociateOID            | String | True     |                                  | No         |             |
| ReportsToWorkerID                | String | True     |                                  | No         |             |
| WorkerIDSchemeCode               | String | True     |                                  | No         |             |
| WorkerIDSchemeCodeShortName      | String | True     |                                  | No         |             |
| ReportsToWorkerNameFormattedName | String | True     |                                  | No         |             |
| AsOfDate                         | Date   | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersWorkAssignments

| Name                                                           | Type    | ReadOnly | References                                            | FilterOnly | Description                                          |
| -------------------------------------------------------------- | ------- | -------- | ----------------------------------------------------- | ---------- | ---------------------------------------------------- |
| AssociateOID [KEY]                                             | String  | True     | [Workers.AssociateOID](#workers)                      | No         |                                                      |
| WorkerIdValue                                                  | String  | True     | [Workers.WorkerID](#workers)                          | No         |                                                      |
| ItemID [KEY]                                                   | String  | False    |                                                       | No         |                                                      |
| ActualStartDate                                                | Date    | True     |                                                       | No         |                                                      |
| CompaRatio                                                     | Integer | True     |                                                       | No         |                                                      |
| AdditionalRemunerations                                        | String  | False    |                                                       | No         |                                                      |
| AnnualBenefitBaseRateAmountValue                               | Integer | True     |                                                       | No         |                                                      |
| AnnualBenefitBaseRateCurrencyCode                              | String  | True     |                                                       | No         |                                                      |
| AnnualBenefitBaseRateNameCodeValue                             | String  | True     |                                                       | No         |                                                      |
| AnnualBenefitBaseRateNameCodeLongName                          | String  | True     |                                                       | No         |                                                      |
| AnnualBenefitBaseRateNameCodeShortName                         | String  | True     |                                                       | No         |                                                      |
| AssignedOrganizationalUnits                                    | String  | False    |                                                       | No         |                                                      |
| AssignedWorkLocations                                          | String  | True     |                                                       | No         |                                                      |
| AssignmentCostCenters                                          | String  | True     |                                                       | No         |                                                      |
| AssignmentStatusEffectiveDate                                  | Date    | True     |                                                       | No         |                                                      |
| AssignmentStatusReasonCodeValue                                | String  | False    |                                                       | No         |                                                      |
| AssignmentStatusReasonCodeLongName                             | String  | True     |                                                       | No         |                                                      |
| AssignmentStatusReasonCodeShortName                            | String  | True     |                                                       | No         |                                                      |
| AssignmentStatusStatusCodeValue                                | String  | True     |                                                       | No         |                                                      |
| AssignmentStatusStatusCodeLongName                             | String  | True     |                                                       | No         |                                                      |
| AssignmentStatusStatusCodeShortName                            | String  | True     |                                                       | No         |                                                      |
| AssignmentTermCodeValue                                        | String  | True     |                                                       | No         |                                                      |
| AssignmentTermCodeLongName                                     | String  | True     |                                                       | No         |                                                      |
| AssignmentTermCodeShortName                                    | String  | True     |                                                       | No         |                                                      |
| BargainingUnitBargainingUnitCodeValue                          | String  | False    |                                                       | No         |                                                      |
| BargainingUnitBargainingUnitCodeLongName                       | String  | True     |                                                       | No         |                                                      |
| BargainingUnitBargainingUnitCodeShortName                      | String  | False    |                                                       | No         |                                                      |
| BargainingUnitSeniorityDate                                    | Date    | False    |                                                       | No         |                                                      |
| BaseRemunerationAnnualRateAmountValue                          | Decimal | True     |                                                       | No         |                                                      |
| BaseRemunerationAnnualRateAmountCurrencyCode                   | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationAnnualRateAmountNameCodeValue                  | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationAnnualRateAmountNameCodeLongName               | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationAnnualRateAmountNameCodeShortName              | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationAssociatedRateQualifiers                       | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationBiweeklyRateAmountValue                        | Decimal | True     |                                                       | No         |                                                      |
| BaseRemunerationBiweeklyRateAmountCurrencyCode                 | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationBiweeklyRateAmountNameCodeLongName             | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationBiweeklyRateAmountNameCodeValue                | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationBiweeklyRateAmountNameCodeShortName            | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationCommissionRatePercentageBaseUnitCodeValue      | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationCommissionRatePercentageBaseUnitCodeLongName   | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationCommissionRatePercentageBaseUnitCodeShortName  | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationCommissionRatePercentageNameCodeValue          | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationCommissionRatePercentageNameCodeLongName       | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationCommissionRatePercentageNameCodeShortName      | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationCommissionRatePercentagePercentageValue        | Integer | True     |                                                       | No         |                                                      |
| BaseRemunerationDailyRateAmountValue                           | Decimal | False    |                                                       | No         |                                                      |
| BaseRemunerationDailyRateAmountCurrencyCode                    | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationDailyRateAmountNameCodeValue                   | String  | False    |                                                       | No         |                                                      |
| BaseRemunerationDailyRateAmountNameCodeLongName                | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationDailyRateAmountNameCodeShortName               | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationEffectiveDate                                  | Date    | False    |                                                       | No         |                                                      |
| BaseRemunerationHourlyRateAmountValue                          | Decimal | False    |                                                       | No         |                                                      |
| BaseRemunerationHourlyRateAmountCurrencyCode                   | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationHourlyRateAmountNameCodeValue                  | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationHourlyRateAmountNameCodeLongName               | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationHourlyRateAmountNameCodeShortName              | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationMonthlyRateAmountValue                         | Decimal | True     |                                                       | No         |                                                      |
| BaseRemunerationMonthlyRateAmountCurrencyCode                  | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationMonthlyRateAmountNameCodeValue                 | String  | False    |                                                       | No         |                                                      |
| BaseRemunerationMonthlyRateAmountNameLongName                  | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationMonthlyRateAmountNameShortName                 | String  | False    |                                                       | No         |                                                      |
| BaseRemunerationPayPeriodRateAmountValue                       | Decimal | True     |                                                       | No         |                                                      |
| BaseRemunerationPayPeriodRateAmountCurrencyCode                | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationPayPeriodRateAmountNameCodeValue               | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationPayPeriodRateAmountNameCodeLongName            | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationPayPeriodRateAmountNameCodeShortName           | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationRecordingBasisCodeValue                        | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationRecordingBasisCodelongName                     | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationRecordingBasisCodeShortName                    | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationSemiMonthlyRateAmountValue                     | Decimal | True     |                                                       | No         |                                                      |
| BaseRemunerationSemiMonthlyRateAmountCurrencyCode              | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationSemiMonthlyRateAmountNameCodeValue             | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationSemiMonthlyRateAmountNameCodeLongName          | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationSemiMonthlyRateAmountNameCodeShortName         | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationWeeklyRateAmountValue                          | Decimal | True     |                                                       | No         |                                                      |
| BaseRemunerationWeeklyRateAmountCurrencyCode                   | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationWeeklyRateAmountNameCodeValue                  | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationWeeklyRateAmountNameCodeLongName               | String  | True     |                                                       | No         |                                                      |
| BaseRemunerationWeeklyRateAmountNameCodeShortName              | String  | True     |                                                       | No         |                                                      |
| ExecutiveIndicator                                             | Boolean | True     |                                                       | No         |                                                      |
| ExecutiveTypeCodeValue                                         | String  | True     |                                                       | No         |                                                      |
| ExecutiveTypeCodeLongName                                      | String  | True     |                                                       | No         |                                                      |
| ExecutiveTypeCodeShortName                                     | String  | True     |                                                       | No         |                                                      |
| ExpectedStartDate                                              | Date    | True     |                                                       | No         |                                                      |
| ExpectedTerminationDate                                        | Date    | True     |                                                       | No         |                                                      |
| FullTimeEquivalenceRatio                                       | Integer | True     |                                                       | No         |                                                      |
| GeographicPayDifferentialCodeValue                             | String  | True     |                                                       | No         |                                                      |
| GeographicPayDifferentialCodeLongName                          | String  | True     |                                                       | No         |                                                      |
| GeographicPayDifferentialCodeShortName                         | String  | True     |                                                       | No         |                                                      |
| GeographicPayDifferentialPercentage                            | Integer | True     |                                                       | No         |                                                      |
| HighlyCompensatedIndicator                                     | Boolean | True     |                                                       | No         |                                                      |
| HighlyCompensatedTypeCodeValue                                 | String  | True     |                                                       | No         |                                                      |
| HighlyCompensatedTypeCodeLongName                              | String  | True     |                                                       | No         |                                                      |
| HighlyCompensatedTypeCodeShortName                             | String  | True     |                                                       | No         |                                                      |
| HireDate                                                       | Date    | True     |                                                       | No         |                                                      |
| HomeOrganizationalUnits                                        | String  | False    |                                                       | No         |                                                      |
| HomeWorkLocationAddressAttentionOfName                         | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressBlockName                               | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressBuildingName                            | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressBuildingNumber                          | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressCareOfName                              | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressCityName                                | String  | False    |                                                       | No         |                                                      |
| HomeWorkLocationAddressCountryCode                             | String  | False    |                                                       | No         |                                                      |
| HomeWorkLocationAddressCountrySubdivisionLevel1CodeValue       | String  | False    |                                                       | No         |                                                      |
| HomeWorkLocationAddressCountrySubdivisionLevel1LongName        | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressCountrySubdivisionLevel1ShortName       | String  | False    |                                                       | No         |                                                      |
| HomeWorkLocationAddressCountrySubdivisionLevel1SubdivisionType | String  | False    |                                                       | No         |                                                      |
| HomeWorkLocationAddressCountrySubdivisionLevel2CodeValue       | String  | False    |                                                       | No         |                                                      |
| HomeWorkLocationAddressCountrySubdivisionLevel2LongName        | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressCountrySubdivisionLevel2ShortName       | String  | False    |                                                       | No         |                                                      |
| HomeWorkLocationAddressCountrySubdivisionLevel2SubdivisionType | String  | False    |                                                       | No         |                                                      |
| HomeWorkLocationAddressDeliveryPoint                           | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressDoor                                    | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressFloor                                   | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressGeoCoordinateLatitude                   | Integer | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressGeoCoordinateLongitude                  | Integer | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressLineFive                                | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressLineFour                                | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressLineOne                                 | String  | False    |                                                       | No         |                                                      |
| HomeWorkLocationAddressLineTwo                                 | String  | False    |                                                       | No         |                                                      |
| HomeWorkLocationAddressLineThree                               | String  | False    |                                                       | No         |                                                      |
| HomeWorkLocationAddressNameCodeValue                           | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressNameCodeLongName                        | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressNameCodeShortName                       | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressPlotID                                  | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressPostalCode                              | String  | False    |                                                       | No         |                                                      |
| HomeWorkLocationAddressPostOfficeBox                           | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressScriptCodeValue                         | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressScriptCodeLongName                      | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressScriptCodeShortName                     | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressStairCase                               | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressStreetName                              | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressStreetTypeCodeValue                     | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressStreetTypeCodeLongName                  | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressStreetTypeCodeShortName                 | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationAddressUnit                                    | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationCommunicationEmails                            | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationCommunicationFaxes                             | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationCommunicationLandlines                         | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationCommunicationMobiles                           | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationCommunicationPagers                            | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationNameCodeValue                                  | String  | False    |                                                       | No         |                                                      |
| HomeWorkLocationNameCodeLongName                               | String  | True     |                                                       | No         |                                                      |
| HomeWorkLocationNameCodeShortName                              | String  | False    |                                                       | No         |                                                      |
| IndustryClassifications                                        | String  | False    |                                                       | No         |                                                      |
| JobCodeValue                                                   | String  | False    |                                                       | No         |                                                      |
| JobCodeEffectiveDate                                           | Date    | True     |                                                       | No         |                                                      |
| JobCodeLongName                                                | String  | True     |                                                       | No         |                                                      |
| JobCodeShortName                                               | String  | False    |                                                       | No         |                                                      |
| JobTitle                                                       | String  | True     |                                                       | No         |                                                      |
| LaborUnionLaborUnionCodeValue                                  | String  | False    |                                                       | No         |                                                      |
| LaborUnionLaborUnionCodeLongName                               | String  | True     |                                                       | No         |                                                      |
| LaborUnionLaborUnionCodeShortName                              | String  | False    |                                                       | No         |                                                      |
| LaborUnionSeniorityDate                                        | Date    | True     |                                                       | No         |                                                      |
| LegalEntityID                                                  | String  | True     |                                                       | No         |                                                      |
| Links                                                          | String  | True     |                                                       | No         |                                                      |
| ManagementPositionIndicator                                    | Boolean | False    |                                                       | No         |                                                      |
| MinimumPayGradeStepDuration                                    | String  | True     |                                                       | No         |                                                      |
| NationalityContextCodeValue                                    | String  | True     |                                                       | No         |                                                      |
| NationalityContextCodeLongName                                 | String  | True     |                                                       | No         |                                                      |
| NationalityContextCodeShortName                                | String  | True     |                                                       | No         |                                                      |
| NextPayGradeStepDate                                           | Date    | True     |                                                       | No         |                                                      |
| OccupationalClassifications                                    | String  | False    |                                                       | No         |                                                      |
| OfferAcceptanceDate                                            | Date    | True     |                                                       | No         |                                                      |
| OfferExtensionDate                                             | Date    | True     |                                                       | No         |                                                      |
| OfficerIndicator                                               | Boolean | True     |                                                       | No         |                                                      |
| OfficerTypeCodeValue                                           | String  | False    |                                                       | No         |                                                      |
| OfficerTypeCodeLongName                                        | String  | True     |                                                       | No         |                                                      |
| OfficerTypeCodeShortName                                       | String  | False    |                                                       | No         |                                                      |
| PayCycleCodeValue                                              | String  | False    |                                                       | No         |                                                      |
| PayCycleCodeLongName                                           | String  | True     |                                                       | No         |                                                      |
| PayCycleCodeShortName                                          | String  | False    |                                                       | No         |                                                      |
| PayGradeCodeValue                                              | String  | False    |                                                       | No         |                                                      |
| PayGradeCodeLongName                                           | String  | True     |                                                       | No         |                                                      |
| PayGradeCodeShortName                                          | String  | False    |                                                       | No         |                                                      |
| PayGradePayRangeMaximumRateAmountValue                         | Decimal | True     |                                                       | No         |                                                      |
| PayGradePayRangeMaximumRateBaseMultiplierValue                 | Integer | True     |                                                       | No         |                                                      |
| PayGradePayRangeMaximumRateBaseUnitCodeValue                   | String  | True     |                                                       | No         |                                                      |
| PayGradePayRangeMaximumRateBaseUnitCodeLongName                | String  | True     |                                                       | No         |                                                      |
| PayGradePayRangeMaximumRateBaseUnitCodeShortName               | String  | True     |                                                       | No         |                                                      |
| PayGradePayRangeMaximumRateCurrencyCode                        | String  | True     |                                                       | No         |                                                      |
| PayGradePayRangeMaximumRateUnitCodeValue                       | String  | True     |                                                       | No         |                                                      |
| PayGradePayRangeMaximumRateUnitCodeLongName                    | String  | True     |                                                       | No         |                                                      |
| PayGradePayRangeMaximumRateUnitCodeShortName                   | String  | True     |                                                       | No         |                                                      |
| PayGradePayRangeMedianRateAmountValue                          | Decimal | True     |                                                       | No         |                                                      |
| PayGradePayRangeMedianRateBaseMultiplierValue                  | Integer | True     |                                                       | No         |                                                      |
| PayGradePayRangeMedianRateBaseUnitCodeValue                    | String  | True     |                                                       | No         |                                                      |
| PayGradePayRangeMedianRateBaseUnitCodeLongName                 | String  | True     |                                                       | No         |                                                      |
| PayGradePayRangeMedianRateBaseUnitCodeShortName                | String  | True     |                                                       | No         |                                                      |
| PayGradePayRangeMedianRateCcurrencyCode                        | String  | True     |                                                       | No         |                                                      |
| PayGradePayRangeMedianRateUnitCodeValue                        | String  | True     |                                                       | No         |                                                      |
| PayGradePayRangeMedianRateUnitCodeLongName                     | String  | True     |                                                       | No         |                                                      |
| PayGradePayRangeMedianRateUnitCodeShortName                    | String  | True     |                                                       | No         |                                                      |
| PayGradePayRangeMinimumRateAmountValue                         | Decimal | True     |                                                       | No         |                                                      |
| PayGradePayRangeMinimumRateBaseMultiplierValue                 | Integer | True     |                                                       | No         |                                                      |
| PayGradePayRangeMinimumRateBaseUnitCodeValue                   | String  | True     |                                                       | No         |                                                      |
| PayGradePayRangeMinimumRateBaseUnitCodeLongName                | String  | True     |                                                       | No         |                                                      |
| PayGradePayRangeMinimumRateBaseUnitCodeShortName               | String  | True     |                                                       | No         |                                                      |
| PayGradePayRangeMinimumRateCurrencyCode                        | String  | True     |                                                       | No         |                                                      |
| PayGradePayRangeMinimumRateUnitCodeValue                       | String  | True     |                                                       | No         |                                                      |
| PayGradePayRangeMinimumRateUnitCodeLongName                    | String  | True     |                                                       | No         |                                                      |
| PayGradePayRangeMinimumRateUnitCodeShortName                   | String  | True     |                                                       | No         |                                                      |
| PayGradeStepCodeValue                                          | String  | True     |                                                       | No         |                                                      |
| PayGradeStepCodeLongName                                       | String  | True     |                                                       | No         |                                                      |
| PayGradeStepCodeShortName                                      | String  | True     |                                                       | No         |                                                      |
| PayGradeStepPayRateAmountValue                                 | Decimal | True     |                                                       | No         |                                                      |
| PayGradeStepPayRateBaseMultiplierValue                         | Integer | True     |                                                       | No         |                                                      |
| PayGradeStepPayRateBaseUnitCodeValue                           | String  | True     |                                                       | No         |                                                      |
| PayGradeStepPayRateBaseUnitCodeLongName                        | String  | True     |                                                       | No         |                                                      |
| PayGradeStepPayRateBaseUnitCodeShortName                       | String  | True     |                                                       | No         |                                                      |
| PayGradeStepPayRateCurrencyCode                                | String  | True     |                                                       | No         |                                                      |
| PayGradeStepPayRateUnitCodeValue                               | String  | True     |                                                       | No         |                                                      |
| PayGradeStepPayRateUnitCodeLongName                            | String  | True     |                                                       | No         |                                                      |
| PayGradeStepPayRateUnitCodeShortName                           | String  | True     |                                                       | No         |                                                      |
| PayrollFileNumber                                              | String  | False    |                                                       | No         |                                                      |
| PayrollGroupCode                                               | String  | False    |                                                       | No         |                                                      |
| PayrollProcessingStatusCodeValue                               | String  | True     |                                                       | No         |                                                      |
| PayrollProcessingStatusCodeEffectiveDate                       | Date    | True     |                                                       | No         |                                                      |
| PayrollProcessingStatusCodeLongName                            | String  | True     |                                                       | No         |                                                      |
| PayrollProcessingStatusCodeShortName                           | String  | True     |                                                       | No         |                                                      |
| PayrollRegionCode                                              | String  | True     |                                                       | No         |                                                      |
| PayrollScheduleGroupID                                         | String  | True     |                                                       | No         |                                                      |
| PayScaleCodeValue                                              | String  | True     |                                                       | No         |                                                      |
| PayScaleCodeLongName                                           | String  | True     |                                                       | No         |                                                      |
| PayScaleCodeShortName                                          | String  | True     |                                                       | No         |                                                      |
| PositionID                                                     | String  | False    |                                                       | No         |                                                      |
| PositionTitle                                                  | String  | True     |                                                       | No         |                                                      |
| PrimaryIndicator                                               | Boolean | True     |                                                       | No         |                                                      |
| RemunerationBasisCodeValue                                     | String  | True     |                                                       | No         |                                                      |
| RemunerationBasisCodeLongName                                  | String  | True     |                                                       | No         |                                                      |
| RemunerationBasisCodeShortName                                 | String  | True     |                                                       | No         |                                                      |
| ReportsTo                                                      | String  | False    |                                                       | No         |                                                      |
| SeniorityDate                                                  | Date    | True     |                                                       | No         |                                                      |
| StandardHoursQuantity                                          | Integer | False    |                                                       | No         |                                                      |
| StandardHoursUnitCodeValue                                     | String  | True     |                                                       | No         |                                                      |
| StandardHoursUnitCodeLongName                                  | String  | True     |                                                       | No         |                                                      |
| StandardHoursUnitCodeShortName                                 | String  | True     |                                                       | No         |                                                      |
| StandardPayPeriodHoursHoursQuantity                            | Integer | True     |                                                       | No         |                                                      |
| StandardPayPeriodHoursUnitCodeValue                            | String  | True     |                                                       | No         |                                                      |
| StandardPayPeriodHoursUnitCodeLongName                         | String  | True     |                                                       | No         |                                                      |
| StandardPayPeriodHoursUnitCodeShortName                        | String  | True     |                                                       | No         |                                                      |
| StockOwnerIndicator                                            | Boolean | True     |                                                       | No         |                                                      |
| StockOwnerPercentage                                           | Integer | True     |                                                       | No         |                                                      |
| TerminationDate                                                | Date    | False    |                                                       | No         |                                                      |
| VipIndicator                                                   | Boolean | True     |                                                       | No         |                                                      |
| VipTypeCodeValue                                               | String  | True     |                                                       | No         |                                                      |
| VipTypeCodeLongName                                            | String  | True     |                                                       | No         |                                                      |
| VipTypeCodeShortName                                           | String  | True     |                                                       | No         |                                                      |
| WageLawCoverageCodeValue                                       | String  | False    | [WageLawCoverageCode.CodeValue](#wagelawcoveragecode) | No         |                                                      |
| WageLawCoverageCodeLongName                                    | String  | True     |                                                       | No         |                                                      |
| WageLawCoverageCodeShortName                                   | String  | False    |                                                       | No         |                                                      |
| WageLawCoverageWageLawNameCodeValue                            | String  | True     |                                                       | No         |                                                      |
| WageLawCoverageWageLawNameCodeLongName                         | String  | True     |                                                       | No         |                                                      |
| WageLawCoverageWageLawNameCodeShortName                        | String  | True     |                                                       | No         |                                                      |
| WorkArrangementCodeValue                                       | String  | True     |                                                       | No         |                                                      |
| WorkArrangementCodeLongName                                    | String  | True     |                                                       | No         |                                                      |
| WorkArrangementCodeShortName                                   | String  | True     |                                                       | No         |                                                      |
| WorkerGroups                                                   | String  | True     |                                                       | No         |                                                      |
| WorkerProbationIndicator                                       | Boolean | True     |                                                       | No         |                                                      |
| WorkerProbationPeriodEndDate                                   | Date    | True     |                                                       | No         |                                                      |
| WorkerProbationPeriodStartDate                                 | Date    | True     |                                                       | No         |                                                      |
| WorkerTypeCodeValue                                            | String  | False    | [WorkerTypeCode.CodeValue](#workertypecode)           | No         |                                                      |
| WorkerTypeCodeLongName                                         | String  | True     |                                                       | No         |                                                      |
| WorkerTypeCodeShortName                                        | String  | True     |                                                       | No         |                                                      |
| WorkLevelCodeValue                                             | String  | True     |                                                       | No         |                                                      |
| WorkLevelCodeLongName                                          | String  | True     |                                                       | No         |                                                      |
| WorkLevelCodeShortName                                         | String  | True     |                                                       | No         |                                                      |
| WorkShiftCodeValue                                             | String  | True     |                                                       | No         |                                                      |
| WorkShiftCodeLongName                                          | String  | True     |                                                       | No         |                                                      |
| WorkShiftCodeShortName                                         | String  | True     |                                                       | No         |                                                      |
| JobFunctionCodeValue                                           | String  | True     |                                                       | No         |                                                      |
| JobFunctionCodeShortName                                       | String  | True     |                                                       | No         |                                                      |
| JobFunctionCodeLongName                                        | String  | True     |                                                       | No         |                                                      |
| AsOfDate                                                       | Date    | True     |                                                       | No         |                                                      |
| EffectiveDate                                                  | Date    | False    |                                                       | Yes        | To update positionid and AssignedOrganizationalUnits |
| LastWorkedDate                                                 | Date    | False    |                                                       | Yes        | Worker Termination Update                            |
| RehireEligibleIndicator                                        | Boolean | False    |                                                       | Yes        | Worker Termination Update                            |
| SeveranceEligibleIndicator                                     | Boolean | False    |                                                       | Yes        | Worker Termination Update                            |
| TerminationComments                                            | String  | False    |                                                       | Yes        | Worker Termination Update                            |
| BaseRemunerationCode                                           | String  | False    |                                                       | Yes        |                                                      |
| EventReasonCode                                                | String  | False    |                                                       | Yes        |                                                      |

[Return to Top](#objects-supported)

## WorkersWorkAssignmentsAssignedOrganizationalUnits

| Name              | Type   | ReadOnly | References                       | FilterOnly | Description |
| ----------------- | ------ | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID      | String | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID          | String | True     | [Workers.WorkerID](#workers)     | No         |             |
| ItemID            | String | True     |                                  | No         |             |
| NameCode          | String | True     |                                  | No         |             |
| NameCodeLongName  | String | True     |                                  | No         |             |
| NameCodeShortName | String | True     |                                  | No         |             |
| TypeCode          | String | True     |                                  | No         |             |
| TypeCodeLongName  | String | True     |                                  | No         |             |
| TypeCodeShortName | String | True     |                                  | No         |             |
| AsOfDate          | Date   | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersWorkAssignmentsAssignedWorkLocations

| Name                                           | Type    | ReadOnly | References                       | FilterOnly | Description |
| ---------------------------------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID                                   | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID                                       | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| AddressAttentionOfName                         | String  | True     |                                  | No         |             |
| AddressBlockName                               | String  | True     |                                  | No         |             |
| AddressBuildingName                            | String  | True     |                                  | No         |             |
| AddressBuildingNumber                          | String  | True     |                                  | No         |             |
| AddressCareOfName                              | String  | True     |                                  | No         |             |
| AddressCityName                                | String  | True     |                                  | No         |             |
| AddressCountryCode                             | String  | True     |                                  | No         |             |
| AddressCountrySubdivisionLevel1CodeValue       | String  | True     |                                  | No         |             |
| AddressCountrySubdivisionLevel1LongName        | String  | True     |                                  | No         |             |
| AddressCountrySubdivisionLevel1ShortName       | String  | True     |                                  | No         |             |
| AddressCountrySubdivisionLevel1SubdivisionType | String  | True     |                                  | No         |             |
| AddressCountrySubdivisionLevel2CodeValue       | String  | True     |                                  | No         |             |
| AddressCountrySubdivisionLevel2LongName        | String  | True     |                                  | No         |             |
| AddressCountrySubdivisionLevel2ShortName       | String  | True     |                                  | No         |             |
| AddressCountrySubdivisionLevel2SubdivisionType | String  | True     |                                  | No         |             |
| AddressDeliveryPoint                           | String  | True     |                                  | No         |             |
| AddressDoor                                    | String  | True     |                                  | No         |             |
| AddressFloor                                   | String  | True     |                                  | No         |             |
| AddressGeoCoordinateLatitude                   | Integer | True     |                                  | No         |             |
| AddressGeoCoordinateLongitude                  | Integer | True     |                                  | No         |             |
| AddressLineFive                                | String  | True     |                                  | No         |             |
| AddressLineFour                                | String  | True     |                                  | No         |             |
| AddressLineOne                                 | String  | True     |                                  | No         |             |
| AddressLineThree                               | String  | True     |                                  | No         |             |
| AddressLineTwo                                 | String  | True     |                                  | No         |             |
| AddressNameCode                                | String  | True     |                                  | No         |             |
| AddressNameCodeLongName                        | String  | True     |                                  | No         |             |
| AddressNameCodeShortName                       | String  | True     |                                  | No         |             |
| AddressPlotID                                  | String  | True     |                                  | No         |             |
| AddressPostalCode                              | String  | True     |                                  | No         |             |
| AddressPostOfficeBox                           | String  | True     |                                  | No         |             |
| AddressScriptCodeValue                         | String  | True     |                                  | No         |             |
| AddressScriptCodeLongName                      | String  | True     |                                  | No         |             |
| AddressScriptCodeShortName                     | String  | True     |                                  | No         |             |
| AddressStairCase                               | String  | True     |                                  | No         |             |
| AddressStreetName                              | String  | True     |                                  | No         |             |
| AddressStreetTypeCode                          | String  | True     |                                  | No         |             |
| AddressStreetTypeCodeLongName                  | String  | True     |                                  | No         |             |
| AddressStreetTypeCodeShortName                 | String  | True     |                                  | No         |             |
| addressUnit                                    | String  | True     |                                  | No         |             |
| CommunicationEmails                            | String  | True     |                                  | No         |             |
| CommunicationFaxes                             | String  | True     |                                  | No         |             |
| CommunicationLandlines                         | String  | True     |                                  | No         |             |
| CommunicationMobiles                           | String  | True     |                                  | No         |             |
| CommunicationPagers                            | String  | True     |                                  | No         |             |
| ItemID                                         | String  | True     |                                  | No         |             |
| NameCode                                       | String  | True     |                                  | No         |             |
| NameCodeLongName                               | String  | True     |                                  | No         |             |
| NameCodeShortName                              | String  | True     |                                  | No         |             |
| AsOfDate                                       | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersWorkAssignmentsAssignedWorkLocationsCommunicationEmails

| Name                  | Type    | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID          | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID              | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| EmailUri              | String  | True     |                                  | No         |             |
| ItemID                | String  | True     |                                  | No         |             |
| NameCode              | String  | True     |                                  | No         |             |
| NameCodeLongName      | String  | True     |                                  | No         |             |
| NameCodeShortName     | String  | True     |                                  | No         |             |
| NotificationIndicator | Boolean | True     |                                  | No         |             |
| AsOfDate              | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersWorkAssignmentsAssignedWorkLocationsCommunicationFaxes

| Name                  | Type    | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID          | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID              | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| Access                | String  | True     |                                  | No         |             |
| AreaDialing           | String  | True     |                                  | No         |             |
| CountryDialing        | String  | True     |                                  | No         |             |
| DialNumber            | String  | True     |                                  | No         |             |
| Extension             | String  | True     |                                  | No         |             |
| FormattedNumber       | String  | True     |                                  | No         |             |
| ItemID                | String  | True     |                                  | No         |             |
| NameCode              | String  | True     |                                  | No         |             |
| NameCodeLongName      | String  | True     |                                  | No         |             |
| NameCodeShortName     | String  | True     |                                  | No         |             |
| NotificationIndicator | Boolean | True     |                                  | No         |             |
| AsOfDate              | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersWorkAssignmentsAssignedWorkLocationsCommunicationLandlines

| Name                  | Type    | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID          | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID              | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| Access                | String  | True     |                                  | No         |             |
| AreaDialing           | String  | True     |                                  | No         |             |
| CountryDialing        | String  | True     |                                  | No         |             |
| DialNumber            | String  | True     |                                  | No         |             |
| Extension             | String  | True     |                                  | No         |             |
| FormattedNumber       | String  | True     |                                  | No         |             |
| ItemID                | String  | True     |                                  | No         |             |
| NameCode              | String  | True     |                                  | No         |             |
| NameCodeLongName      | String  | True     |                                  | No         |             |
| NameCodeShortName     | String  | True     |                                  | No         |             |
| NotificationIndicator | Boolean | True     |                                  | No         |             |
| AsOfDate              | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersWorkAssignmentsAssignedWorkLocationsCommunicationMobiles

| Name                  | Type    | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID          | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID              | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| Access                | String  | True     |                                  | No         |             |
| AreaDialing           | String  | True     |                                  | No         |             |
| CountryDialing        | String  | True     |                                  | No         |             |
| DialNumber            | String  | True     |                                  | No         |             |
| Extension             | String  | True     |                                  | No         |             |
| FormattedNumber       | String  | True     |                                  | No         |             |
| ItemID                | String  | True     |                                  | No         |             |
| NameCode              | String  | True     |                                  | No         |             |
| NameCodeLongName      | String  | True     |                                  | No         |             |
| NameCodeShortName     | String  | True     |                                  | No         |             |
| NotificationIndicator | Boolean | True     |                                  | No         |             |
| AsOfDate              | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersWorkAssignmentsAssignedWorkLocationsCommunicationPagers

| Name                  | Type    | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID          | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID              | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| Access                | String  | True     |                                  | No         |             |
| AreaDialing           | String  | True     |                                  | No         |             |
| CountryDialing        | String  | True     |                                  | No         |             |
| DialNumber            | String  | True     |                                  | No         |             |
| Extension             | String  | True     |                                  | No         |             |
| FormattedNumber       | String  | True     |                                  | No         |             |
| ItemID                | String  | True     |                                  | No         |             |
| NameCode              | String  | True     |                                  | No         |             |
| NameCodeLongName      | String  | True     |                                  | No         |             |
| NameCodeShortName     | String  | True     |                                  | No         |             |
| NotificationIndicator | Boolean | True     |                                  | No         |             |
| AsOfDate              | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersWorkAssignmentsHomeOrganizationalUnits

| Name              | Type   | ReadOnly | References                       | FilterOnly | Description |
| ----------------- | ------ | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID      | String | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID          | String | True     | [Workers.WorkerID](#workers)     | No         |             |
| ItemID            | String | True     |                                  | No         |             |
| NameCodeValue     | String | True     |                                  | No         |             |
| NameCodeLongName  | String | True     |                                  | No         |             |
| NameCodeShortName | String | True     |                                  | No         |             |
| TypeCodeValue     | String | True     |                                  | No         |             |
| TypeCodeLongName  | String | True     |                                  | No         |             |
| TypeCodeShortName | String | True     |                                  | No         |             |
| AsOfDate          | Date   | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersWorkAssignmentsHomeWorkLocationCommunicationEmails

| Name                  | Type    | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID          | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID              | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| EmailUri              | String  | True     |                                  | No         |             |
| ItemID                | String  | True     |                                  | No         |             |
| NameCode              | String  | True     |                                  | No         |             |
| NameCodeLongName      | String  | True     |                                  | No         |             |
| NameCodeShortName     | String  | True     |                                  | No         |             |
| NotificationIndicator | Boolean | True     |                                  | No         |             |
| AsOfDate              | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersWorkAssignmentsHomeWorkLocationCommunicationFaxes

| Name                  | Type    | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID          | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID              | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| Access                | String  | True     |                                  | No         |             |
| AreaDialing           | String  | True     |                                  | No         |             |
| CountryDialing        | String  | True     |                                  | No         |             |
| DialNumber            | String  | True     |                                  | No         |             |
| Extension             | String  | True     |                                  | No         |             |
| FormattedNumber       | String  | True     |                                  | No         |             |
| ItemID                | String  | True     |                                  | No         |             |
| NameCode              | String  | True     |                                  | No         |             |
| NameCodeLongName      | String  | True     |                                  | No         |             |
| NameCodeShortName     | String  | True     |                                  | No         |             |
| NotificationIndicator | Boolean | True     |                                  | No         |             |
| AsOfDate              | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersWorkAssignmentsHomeWorkLocationCommunicationLandlines

| Name                  | Type    | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID          | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID              | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| Access                | String  | True     |                                  | No         |             |
| AreaDialing           | String  | True     |                                  | No         |             |
| CountryDialing        | String  | True     |                                  | No         |             |
| DialNumber            | String  | True     |                                  | No         |             |
| Extension             | String  | True     |                                  | No         |             |
| FormattedNumber       | String  | True     |                                  | No         |             |
| ItemID                | String  | True     |                                  | No         |             |
| NameCode              | String  | True     |                                  | No         |             |
| NameCodeLongName      | String  | True     |                                  | No         |             |
| NameCodeShortName     | String  | True     |                                  | No         |             |
| NotificationIndicator | Boolean | True     |                                  | No         |             |
| AsOfDate              | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersWorkAssignmentsHomeWorkLocationCommunicationMobiles

| Name                  | Type    | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID          | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID              | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| Access                | String  | True     |                                  | No         |             |
| AreaDialing           | String  | True     |                                  | No         |             |
| CountryDialing        | String  | True     |                                  | No         |             |
| DialNumber            | String  | True     |                                  | No         |             |
| Extension             | String  | True     |                                  | No         |             |
| FormattedNumber       | String  | True     |                                  | No         |             |
| ItemID                | String  | True     |                                  | No         |             |
| NameCode              | String  | True     |                                  | No         |             |
| NameCodeLongName      | String  | True     |                                  | No         |             |
| NameCodeShortName     | String  | True     |                                  | No         |             |
| NotificationIndicator | Boolean | True     |                                  | No         |             |
| AsOfDate              | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersWorkAssignmentsHomeWorkLocationCommunicationPagers

| Name                  | Type    | ReadOnly | References                       | FilterOnly | Description |
| --------------------- | ------- | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID          | String  | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID              | String  | True     | [Workers.WorkerID](#workers)     | No         |             |
| Access                | String  | True     |                                  | No         |             |
| AreaDialing           | String  | True     |                                  | No         |             |
| CountryDialing        | String  | True     |                                  | No         |             |
| DialNumber            | String  | True     |                                  | No         |             |
| Extension             | String  | True     |                                  | No         |             |
| FormattedNumber       | String  | True     |                                  | No         |             |
| ItemID                | String  | True     |                                  | No         |             |
| NameCode              | String  | True     |                                  | No         |             |
| NameCodeLongName      | String  | True     |                                  | No         |             |
| NameCodeShortName     | String  | True     |                                  | No         |             |
| NotificationIndicator | Boolean | True     |                                  | No         |             |
| AsOfDate              | Date    | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersWorkAssignmentsIndustryClassifications

| Name                        | Type   | ReadOnly | References                       | FilterOnly | Description |
| --------------------------- | ------ | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID                | String | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID                    | String | True     | [Workers.WorkerID](#workers)     | No         |             |
| ClassificationCode          | String | True     |                                  | No         |             |
| ClassificationCodeLongName  | String | True     |                                  | No         |             |
| ClassificationCodeShortName | String | True     |                                  | No         |             |
| ItemID                      | String | True     |                                  | No         |             |
| NameCode                    | String | True     |                                  | No         |             |
| NameCodeLongName            | String | True     |                                  | No         |             |
| NameCodeShortName           | String | True     |                                  | No         |             |
| AsOfDate                    | Date   | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersWorkAssignmentsLinks

| Name             | Type   | ReadOnly | References                       | FilterOnly | Description |
| ---------------- | ------ | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID     | String | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID         | String | True     | [Workers.WorkerID](#workers)     | No         |             |
| CanonicalUri     | String | True     |                                  | No         |             |
| EncType          | String | True     |                                  | No         |             |
| Href             | String | True     |                                  | No         |             |
| MediaType        | String | True     |                                  | No         |             |
| Method           | String | True     |                                  | No         |             |
| PayLoadArguments | String | True     |                                  | No         |             |
| Rel              | String | True     |                                  | No         |             |
| Schema           | String | True     |                                  | No         |             |
| TargetSchema     | String | True     |                                  | No         |             |
| Title            | String | True     |                                  | No         |             |
| AsOfDate         | Date   | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersWorkAssignmentsOccupationalClassifications

| Name                        | Type   | ReadOnly | References                       | FilterOnly | Description |
| --------------------------- | ------ | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID                | String | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID                    | String | True     | [Workers.WorkerID](#workers)     | No         |             |
| ClassificationCode          | String | True     |                                  | No         |             |
| ClassificationCodeShortName | String | True     |                                  | No         |             |
| ItemID                      | String | True     |                                  | No         |             |
| NameCode                    | String | True     |                                  | No         |             |
| NameCodeShortName           | String | True     |                                  | No         |             |
| AsOfDate                    | Date   | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkersWorkAssignmentsWorkerGroups

| Name               | Type   | ReadOnly | References                       | FilterOnly | Description |
| ------------------ | ------ | -------- | -------------------------------- | ---------- | ----------- |
| AssociateOID       | String | True     | [Workers.AssociateOID](#workers) | No         |             |
| WorkerID           | String | True     | [Workers.WorkerID](#workers)     | No         |             |
| GroupCode          | String | True     |                                  | No         |             |
| GroupCodeLongName  | String | True     |                                  | No         |             |
| GroupCodeShortName | String | True     |                                  | No         |             |
| ItemID             | String | True     |                                  | No         |             |
| NameCode           | String | True     |                                  | No         |             |
| NameCodeLongName   | String | True     |                                  | No         |             |
| NameCodeShortName  | String | True     |                                  | No         |             |
| AsOfDate           | Date   | True     |                                  | No         |             |

[Return to Top](#objects-supported)

## WorkerTypeCode

| Name      | Type   | ReadOnly | References | FilterOnly | Description |
| --------- | ------ | -------- | ---------- | ---------- | ----------- |
| CodeValue | String | True     |            | No         |             |
| ShortName | String | True     |            | No         |             |

[Return to Top](#objects-supported)

## WorkSchedules

| Name                    | Type   | ReadOnly | References | FilterOnly | Description |
| ----------------------- | ------ | -------- | ---------- | ---------- | ----------- |
| AssociateOID            | String | True     |            | No         |             |
| ScheduleID              | String | True     |            | No         |             |
| WorkerName              | String | True     |            | No         |             |
| WorkerFamilyName1       | String | True     |            | No         |             |
| WorkerFormattedName     | String | True     |            | No         |             |
| workAssignmentID        | String | True     |            | No         |             |
| schedulePeriodStartDate | Date   | True     |            | No         |             |
| schedulePeriodEndDate   | Date   | True     |            | No         |             |
| scheduleDays            | String | True     |            | No         |             |

[Return to Top](#objects-supported)

## WorkSchedulesEntries

| Name                       | Type     | ReadOnly | References | FilterOnly | Description |
| -------------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| AssociateOID               | String   | True     |            | No         |             |
| ScheduleID                 | String   | True     |            | No         |             |
| WorkerFormattedName        | String   | True     |            | No         |             |
| workAssignmentID           | String   | True     |            | No         |             |
| ScheduleEntryID            | String   | True     |            | No         |             |
| DaySequenceNumber          | String   | True     |            | No         |             |
| ScheduleDayDate            | Date     | True     |            | No         |             |
| Actions                    | String   | True     |            | No         |             |
| categoryTypeCode           | String   | True     |            | No         |             |
| ShiftTypeCode              | String   | True     |            | No         |             |
| EarningAllocations         | String   | True     |            | No         |             |
| EntryComments              | String   | True     |            | No         |             |
| PayCodeValue               | String   | True     |            | No         |             |
| PayCodeShortName           | String   | True     |            | No         |             |
| EntryStatusCode            | String   | True     |            | No         |             |
| StateDateTimePeriod        | Datetime | True     |            | No         |             |
| EndDateTimePeriod          | Datetime | True     |            | No         |             |
| StartDatePeriod            | Date     | True     |            | No         |             |
| EndDatePeriod              | Date     | True     |            | No         |             |
| TotalTimeValue             | String   | True     |            | No         |             |
| TotalTimeNameCode          | String   | True     |            | No         |             |
| TotalTimeNameCodeShortName | String   | True     |            | No         |             |
| ScheduledHoursQuantity     | String   | True     |            | No         |             |

[Return to Top](#objects-supported)
