---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b65b51286d2a13a894d3c569bfe94274136af09285311e675a8f9f9df859423
title: 추출을 위한 사이트 표준 시간대 설정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/tz_for_extracts.md
canonical_url: https://help.tableau.com/current/online/ko-kr/tz_for_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ca7f986d0d3c150ec20192193c4c0dbc402507e0b452b9c2103ac8d6fed28fb1
description: Set the site time zone for extract-based data sources on Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 시간 설정 변경

Tableau Cloud로 작업할 때 두 개의 시간 관련 구성을 설정할 수 있습니다.

## 추출을 위한 사이트 표준 시간대 설정

사이트에서 추출 기반 데이터 원본의 기본 표준 시간대는 UTC(협정 세계시)입니다. 사이트 관리자는 다른 표준 시간대를 설정할 수 있습니다.

추출을 위한 사이트 표준 시간대를 설정하려면:

1. Tableau에 관리자로 로그인합니다.
2. 구성하려는 사이트에서 `Settings`을 클릭합니다.
3. `Site Time Zone for Extracts` 섹션에서 표준 시간대를 선택한 다음 `Save`을 클릭합니다.

계산된 필드에서 NOW() 또는 TODAY() 같은 함수는 표준 시간대를 고려합니다. 추출에 대한 자세한 내용은 Tableau Desktop 도움말에서 [데이터 추출](https://help.tableau.com/current/pro/desktop/ko-kr/extracting_data.htm)을 참조하십시오.

표준 시간대 설정은 추출 기반 데이터 원본에 사용될 뿐만 아니라 내부 추출에도 영향을 미칩니다. 예를 들어 Tableau가 텍스트 파일과 같은 파일 기반 데이터 원본에 연결하면 추출이 내부에서 자동으로 만들어집니다. 마찬가지로 Tableau가 내부 추출을 사용하여 다른 원본의 데이터를 통합하는 경우에도 이 동작이 수행됩니다.

표준 시간대 설정은 기준 날짜 필터 캡션이 표시되는 방식에도 영향을 미칩니다.

**참고:** 브라우저에서 통합 문서를 볼 때 기준 날짜 필터 캡션(예: '지난 7일')은 사용자의 현지 표준 시간대를 사용하여 렌더링됩니다. 그러나 내보낸 파일(다운로드 > 이미지 또는 다운로드 > PDF)은 Tableau Cloud 포드에서 렌더링되며, 이때 포드의 표준 시간대가 사용됩니다. 이로 인해 내보낸 필터 캡션이 브라우저에 표시되는 내용과 최대 하루 정도 차이가 날 수 있습니다. 이는 캡션 텍스트에만 영향을 미치며 기초 데이터는 정확한 상태로 유지됩니다. 브라우저와 내보낸 뷰에서 일관된 캡션을 유지하려면 대신 시작 날짜와 종료 날짜가 고정된 **날짜 범위** 필터를 사용하십시오.

## 컴퓨터 시계를 UTC와 동기화

Tableau Cloud 사이트에 표시되는 타임스탬프는 사이트가 배포된 포드의 UTC(협정 세계시)를 따릅니다. 컴퓨터의 시간이 사이트에서 사용하는 시간과 일치하도록 하려면 다음 제안 사항 중 하나를 사용하여 컴퓨터의 시스템 시계를 UTC와 동기화하면 됩니다.

- 컴퓨터가 AWS(Amazon Web Services)에 배포된 경우 AWS 웹 사이트의 [Amazon Time Sync Service를 통한 서버 시간 동기화 기능 제공](https://aws.amazon.com/ko/blogs/korea/keeping-time-with-amazon-time-sync-service/) 블로그 게시물에 설명된 대로 NTP(Network Time Protocol) 원본을 사용하여 컴퓨터의 시스템 시계를 동기화할 수 있습니다.
- 컴퓨터가 AWS 외부에 배포된 경우 미국 국립표준기술원(NIST) 웹 사이트의 [운영 체제에 내장된 도구를 사용하여 인터넷을 통해 컴퓨터 시계 설정(영문)](https://www.nist.gov/pml/time-and-frequency-division/time-distribution/internet-time-service-its) 페이지에 설명된 대로 NIST 시간 서버 중 하나를 사용하여 컴퓨터의 시스템 시계를 동기화할 수 있습니다.