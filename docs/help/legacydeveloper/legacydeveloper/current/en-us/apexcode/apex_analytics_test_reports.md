---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 0decd1bcbe3da21b61d0163fea525bc494bed34f38a7dcda43f02861d5f6f646
title: Test Reports
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexcode/apex_analytics_test_reports.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_analytics_test_reports.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: c43217fb4de765ce0d93d0c9642afd030d124dbe9278f9a3dcf11ef302244de3
description: Like all Apex code, Salesforce Reports and Dashboards API via Apex code requires test coverage.
---
# Test Reports

Like all Apex code, Salesforce Reports and Dashboards API via Apex code requires test coverage.

The Reporting Apex methods don’t run in system mode, they run in the context of the current user (also called the _context user_ or the _logged-in_ user). The methods have access to whatever the current user has access to.

In Apex tests, report runs always ignore the SeeAllData annotation, regardless of whether the annotation is set to true or false. This means that report results will include pre-existing data that the test didn’t create. There is no way to disable the SeeAllData annotation for a report execution. To limit results, use a filter on the report.

![Note](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/images/icon_note.png)

#### Note

Records inserted during the test method aren’t guaranteed to appear in the report results, even though report runs ignore the SeeAllData annotation. To limit report results reliably, use a filter, not a record count.

## Create a Reports Test Class

The following example tests asynchronous and synchronous reports. This sample assumes you have created and saved a report with the Developer Name Closed\_Sales\_This\_Quarter. Each method:

- Creates a new Opportunity object and uses it to set a filter on the report.
- Runs the report.
- Calls assertions to validate the data.

![Note](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/images/icon_note.png)

#### Note

In Apex tests, asynchronous reports execute only after the test is stopped using the Test.stopTest method. Test.stopTest flushes asynchronous work only in the current test method. A helper method that later calls Reports.ReportManager.getReportInstance doesn’t rerun the report. Always check getStatus() before you call getReportResults(). If the status is Error, the instance finished unsuccessfully—that’s a status value, not an Apex exception.

@IsTest
public with sharing class ReportsInApexTest{

    @IsTest(SeeAllData='true')
    public static void testAsyncReportWithTestData() {

      List <Report> reportList = \[SELECT Id,DeveloperName FROM Report WHERE
          DeveloperName = 'Closed\_Sales\_This\_Quarter' WITH USER\_MODE\];
      String reportId = (String)reportList.get(0).get('Id');
      
      // Create an Opportunity object.
      Opportunity opp = new Opportunity(Name='ApexTestOpp', StageName='stage',
          Probability = 95, CloseDate=system.today());
      insert as user opp;
    
      Reports.ReportMetadata reportMetadata =
          Reports.ReportManager.describeReport(reportId).getReportMetadata();
      
      // Add a filter.
      List<Reports.ReportFilter> filters = new List<Reports.ReportFilter>(); 
      Reports.ReportFilter newFilter = new Reports.ReportFilter();
      newFilter.setColumn('OPPORTUNITY\_NAME');
      newFilter.setOperator('equals');
      newFilter.setValue('ApexTestOpp');
      filters.add(newFilter);
      reportMetadata.setReportFilters(filters);
      
      Test.startTest();
       
      Reports.ReportInstance instanceObj =
          Reports.ReportManager.runAsyncReport(reportId,reportMetadata,false);
      String instanceId = instanceObj.getId();
      
      // Report instance is not available yet.
      Test.stopTest();
      // After the stopTest method, the report has finished executing
      // and the instance is available.
     
      instanceObj = Reports.ReportManager.getReportInstance(instanceId);
      Assert.areEqual('Success', instanceObj.getStatus(),
          'Async report failed: ' + instanceObj);
      Assert.areEqual(1, reportMetadata.getReportFilters().size());
      Assert.areEqual('OPPORTUNITY\_NAME', reportMetadata.getReportFilters()\[0\].getColumn());

      // Pass the instance ID to a helper only after stopTest.
      MyReportService.processInstance(instanceId);
    }
  
    @IsTest(SeeAllData='true')
    public static void testSyncReportWithTestData() {
    
      // Create an Opportunity Object.
      Opportunity opp = new Opportunity(Name='ApexTestOpp', StageName='stage',
          Probability = 95, CloseDate=system.today());
      insert as user opp;
      
      List <Report> reportList = \[SELECT Id,DeveloperName FROM Report WHERE
          DeveloperName = 'Closed\_Sales\_This\_Quarter' WITH USER\_MODE\];
      String reportId = (String)reportList.get(0).get('Id');
      
      Reports.ReportMetadata reportMetadata =
          Reports.ReportManager.describeReport(reportId).getReportMetadata();
      
      // Add a filter.
      List<Reports.ReportFilter> filters = new List<Reports.ReportFilter>(); 
      Reports.ReportFilter newFilter = new Reports.ReportFilter();
      newFilter.setColumn('OPPORTUNITY\_NAME');
      newFilter.setOperator('equals');
      newFilter.setValue('ApexTestOpp');
      filters.add(newFilter);
      reportMetadata.setReportFilters(filters);
      
      Reports.ReportResults result =
          Reports.ReportManager.runReport(reportId,reportMetadata,false);
      Assert.isNotNull(result);
      Assert.areEqual(1, reportMetadata.getReportFilters().size());
      Assert.areEqual('OPPORTUNITY\_NAME', reportMetadata.getReportFilters()\[0\].getColumn());
    }
}

public with sharing class MyReportService {
    public static void processInstance(String instanceId) {
        Reports.ReportInstance inst =
            Reports.ReportManager.getReportInstance(instanceId);
        Assert.areEqual('Success', inst.getStatus(),
            'Async report failed: ' + inst);
        // Safe to call inst.getReportResults()
    }
}