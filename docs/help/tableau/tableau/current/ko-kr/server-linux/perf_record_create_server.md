---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06952ec7606eed9cf76e40434d54f4bb1d4983fd60bb6fee53c5ff6895bf2a9b
title: 성능 기록 만들기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/perf_record_create_server.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/perf_record_create_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: daa92af9e43a5524633d82b2b3e00db4e49218bd024db668e980c4c659b9a2ad
description: Enable and create a performance recording for a view on Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 성능 기록 만들기

Tableau의 성능 기록 기능은 통합 문서와 상호 작용할 때 핵심 이벤트에 대한 성능 정보를 기록합니다. 나중에 통합 문서에서 Tableau가 작성한 성능 메트릭을 확인하여 성능에 영향을 주는 것으로 알려진 여러 이벤트를 분석하고 문제를 해결할 수 있습니다.

- 쿼리 실행
- 쿼리 컴파일
- 지오코딩
- 데이터 원본에 대한 연결
- 레이아웃 계산
- 추출 항목 생성
- 데이터 통합
- 서버 렌더링(Tableau Server에만 해당)

Tableau 지원 부서에서 성능 문제를 진단할 때 사용자에게 성능 통합 문서를 작성하도록 요청할 수 있습니다.

Windows에서 Tableau Server를 사용하려고 하십니까? [성능 기록 만들기](https://help.tableau.com/current/server/ko-kr/perf_record_create_server.htm "새 브라우저 탭에서 항목이 열림")를 참조하십시오.

## 사이트에서 성능 기록을 사용

기본적으로 사이트에는 성능 기록이 사용되지 않습니다. 서버 관리자가 사이트별로 성능 기록을 사용하도록 설정할 수 있습니다.

1. 성능 기록을 사용하도록 설정할 사이트로 이동합니다.
2. 설정을 선택합니다.
    
    ![통합 문서 성과 메트릭 페이지입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/server-workbook-perf-metrics-settings.png)
3. 통합 문서 성능 메트릭에서 통합 문서 성능 메트릭 기록을 선택합니다.
4. 저장을 선택합니다.

## 뷰의 성능 기록 시작

1. 성능을 기록하려는 뷰를 엽니다.
    
    뷰를 열면 Tableau Server가 URL 다음에 ":iid=<_n_\>"을 추가합니다. 이것이 세션 ID입니다. 예를 들면 다음과 같습니다.
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:iid=1
2. 뷰 URL의 끝에서 세션 ID 바로 앞에 `:record_performance=yes&`를 입력합니다. 예:
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:record\_performance=yes&:iid=1
3. 툴바에서 **새로 고침** 단추를 선택합니다.
4. 뷰를 로드합니다.

## 성능 기록 보기

성능 기록이 진행되는 동안 메뉴 모음에 새로운 아이콘이 표시됩니다.

![](/tableau/current/ko-kr/server-linux/ko-kr/Img/server_perf_recording.png)

이를 사용하여 성능 기록을 볼 수 있습니다.

1. 성능 기록 데이터 보기 아이콘을 클릭하여 성능 통합 문서를 엽니다. 이 통합 문서는 성능 데이터의 최신 스냅샷입니다. 뷰를 사용한 작업을 계속 진행하면서도 추가 스냅샷을 만들 수 있으며, 성능 데이터는 누적됩니다.
2. 기록을 중지하려면 다른 페이지로 이동하거나 URL에서 `:record_performance=yes`를 제거합니다.

## 성능 기록 사용

성능 기록을 해석하는 방법에 대한 자세한 내용은 [성능 기록 해석](https://help.tableau.com/current/server-linux/ko-kr/perf_record_interpret_server.htm)을 참조하십시오.