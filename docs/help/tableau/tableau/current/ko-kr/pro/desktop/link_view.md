---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f674901f74bbe5604bc8589069f1608aada3291c0bc0514faca0b69b25ce42d
title: 뷰의 PNG, PDF 또는 CSV에 연결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/link_view.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/link_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8cdb852e4017355896073543342a3983cad6a8207cb5f93d5668bf41d775017e
description: Link to PNG, PDF, or CSV versions of a view for sites that don't support embedding.
products:
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 뷰의 PNG, PDF 또는 CSV에 연결

**참고:** 이러한 형식을 연결하는 대신 다운로드하려면 [뷰 및 통합 문서 다운로드](https://help.tableau.com/current/pro/desktop/ko-kr/export.htm)를 참조하십시오. 또는 Tableau Desktop을 사용하는 경우 [뷰 내보내기](https://help.tableau.com/current/pro/desktop/ko-kr/save_export_image.htm) 및 [데이터 내보내기](https://help.tableau.com/current/pro/desktop/ko-kr/save_export_data.htm)를 참조하십시오.

[내장된 인터랙티브 Tableau 뷰](https://help.tableau.com/current/pro/desktop/ko-kr/embed.htm)를 지원하지 않는 웹 사이트 또는 응용 프로그램에서 작업하는 경우 이러한 뷰의 PNG 또는 PDF 버전에 연결할 수 있습니다.

스크립팅에 익숙하다면 링크를 사용하여 여러 뷰를 자동으로 PNG, PDF 또는 CSV로 변환할 수도 있습니다. 결과 파일을 Tableau Cloud 또는 Tableau Server 계정이 없는 사용자와 공유하거나, 프레젠테이션에 포함하거나, 향후 참조를 위해 아카이브로 만들 수 있습니다.

이러한 형식에 연결하면 항상 서버에서 사용 가능한 최신 데이터가 로드됩니다. 그러나 대시보드의 CSV는 제목이 사전순으로 가장 먼저인 단일 시트에만 연결됩니다.

1. Tableau 콘텐츠 소유자 또는 사이트 관리자를 통해 대상 독자에게 [콘텐츠 액세스 사용 권한](https://help.tableau.com/current/online/ko-kr/permissions.htm)이 있는지 확인하십시오. 스크립트를 사용하여 여러 파일을 처리하는 경우 사용자에게만 액세스 권한이 필요합니다.
    - PNG 및 PDF 파일에 대한 링크의 경우 이미지/PDF 다운로드 사용 권한이 필요합니다.
    - CSV에 대한 링크의 경우 요약 데이터 다운로드 사용 권한이 필요합니다.
2. 뷰의 브라우저 URL 끝을 해당하는 파일 확장명으로 바꿉니다.
    
    예를 들어 `http://<servername>/#/views/<workbook>/sheet**?:iid=7**`을 `http://<servername>/#/views/<workbook>/sheet**.png**`로 바꿉니다.
3. 뷰를 필터링하려면 파일 확장명 뒤에 물음표를 추가하고 뷰의 데이터 구조를 반영하는 [URL 매개 변수](https://help.tableau.com/current/pro/desktop/ko-kr/embed_structure.htm#Adding)를 추가합니다.
    
    예를 들어 `http://<servername>/#/views/<workbook>/sheet.png`을 `http://<servername>/#/views/<workbook>/sheet.png**?Region=South&Department=Sales**`로 바꿉니다.