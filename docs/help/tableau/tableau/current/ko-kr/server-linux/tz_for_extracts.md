---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4b02d69863c25647f032ec29199b92ccf7b174e461db5feb979f4b93b457db9
title: 추출을 위한 사이트 표준 시간대 설정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/tz_for_extracts.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/tz_for_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a86f02e768709e73d56c6ac3241e015170454173960b1eb18960a6cea9707aa5
description: Set the site time zone for extract-based data sources on Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 추출을 위한 사이트 표준 시간대 설정

사이트에서 추출 기반 데이터 원본의 기본 표준 시간대는 UTC(협정 세계시)입니다. 서버 관리자는 다른 표준 시간대를 설정할 수 있습니다.

추출을 위한 사이트 표준 시간대를 설정하려면:

1. Tableau에 관리자로 로그인합니다.
2. 구성하려는 사이트에서 `Settings`을 클릭합니다.
3. `Site Time Zone for Extracts` 섹션에서 표준 시간대를 선택한 다음 `Save`을 클릭합니다.

계산된 필드에서 NOW() 또는 TODAY() 같은 함수는 표준 시간대를 고려합니다. 추출에 대한 자세한 내용은 Tableau Desktop 도움말에서 [데이터 추출](https://help.tableau.com/current/pro/desktop/ko-kr/extracting_data.htm)을 참조하십시오.

표준 시간대 설정은 추출 기반 데이터 원본에 사용될 뿐만 아니라 내부 추출에도 영향을 미칩니다. 예를 들어 Tableau가 텍스트 파일과 같은 파일 기반 데이터 원본에 연결하면 추출이 내부에서 자동으로 만들어집니다. 마찬가지로 Tableau가 내부 추출을 사용하여 다른 원본의 데이터를 통합하는 경우에도 이 동작이 수행됩니다.

표준 시간대 설정은 기준 날짜 필터 캡션이 표시되는 방식에도 영향을 미칩니다.

**참고:** 브라우저에서 통합 문서를 볼 때 기준 날짜 필터 캡션(예: '지난 7일')은 사용자의 현지 표준 시간대를 사용하여 렌더링됩니다. 그러나 내보낸 파일(다운로드 > 이미지 또는 다운로드 > PDF)은 Tableau Cloud 포드에서 렌더링되며, 이때 포드의 표준 시간대가 사용됩니다. 이로 인해 내보낸 필터 캡션이 브라우저에 표시되는 내용과 최대 하루 정도 차이가 날 수 있습니다. 이는 캡션 텍스트에만 영향을 미치며 기초 데이터는 정확한 상태로 유지됩니다. 브라우저와 내보낸 뷰에서 일관된 캡션을 유지하려면 대신 시작 날짜와 종료 날짜가 고정된 **날짜 범위** 필터를 사용하십시오.