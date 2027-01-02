---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f5b3c6ae034a7fc546e2f999f6f3d067fd17edc7a25e479e080146659e175e21
title: TCP에서 HTTP로 Rserve 연결 마이그레이션
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/rserve_tcp_to_http.md
canonical_url: https://help.tableau.com/current/online/ko-kr/rserve_tcp_to_http.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c95c7e2ad6cff1d390b514bbf3d35b0384910828c6ce96bb51dc3ff0f8d36c8a
description: Migrate Rserve analytics extension connections from TCP to HTTP to get model calculations, the Function Explorer, and higher limits.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# TCP에서 HTTP로 Rserve 연결 마이그레이션

2026년 10월부터 HTTP를 통해 Rserve에 연결할 수 있습니다.2026년 10월 이전에는 Tableau가 전송 계층(TCP)에서만 Rserve와 통신했습니다.HTTP를 통한 Rserve 연결은 [분석 확장 프로그램 API](https://tableau.github.io/analytics-extensions-api/)를 사용하므로 Tableau에서 TabPy 및 기타 분석 확장 프로그램과 동일한 이점을 제공합니다.

- [모델 계산](https://help.tableau.com/current/pro/desktop/ko-kr/r_connection_manage.htm#directly-query-external-analytics-models) 및 [함수 탐색기](https://help.tableau.com/current/pro/desktop/ko-kr/r_connection_manage.htm#custom-functions-explorer-for-deployed-models)에 액세스할 수 있습니다.
- 확장 프로그램에 대한 단순 요청 속도가 최대 10배 빨라집니다.
- 페이로드 제한이 6MB에서 100MB로 증가합니다.
- 요청 시간 제한이 30초에서 60분으로 증가합니다.

**참고**: TCP를 통한 Rserve에는 사용 중단 날짜가 없지만 향후에는 HTTP를 통해서만 Rserve를 사용할 수 있게 됩니다.지금 마이그레이션하면 HTTP를 통한 Rserve의 이점을 즉시 얻을 수 있으며 나중에 추가 조치를 취할 필요가 없습니다.

마이그레이션은 한 번만 수행하면 됩니다.

1. [1단계: Rserve용 HTTP 끝점 설정](#step1RserveHTTP)
2. [2단계: Rserve 연결 바꾸기 또는 업데이트](#step2RserveHTTP) - 다음 중 하나 수행:
    - **새 Rserve HTTP 연결 만들기**.이 방법을 사용하면 기존 연결을 그대로 유지하면서 새 Rserve 연결을 만들고 테스트할 수 있습니다.마이그레이션을 완료하려면 통합 문서를 하나씩 편집해야 합니다.
    - **HTTP를 사용하도록 기존 Rserve 연결 편집**.이 방법이 더 빠르지만 해당 연결을 사용하는 모든 통합 문서의 연결이 자동으로 업데이트됩니다.
3. (선택 사항) [3단계: 통합 문서 연결 업데이트](#step3RserveHTTP) - 새 Rserve HTTP 연결을 만들기로 한 경우 이전 연결을 사용하는 모든 통합 문서가 새 연결을 사용하도록 업데이트해야 합니다.

분석 확장 프로그램 구성에 대한 일반적인 내용은 다음을 참조하십시오. .[분석 확장 프로그램에 대한 연결 구성](https://help.tableau.com/current/online/ko-kr/config_r_tabpy.htm)..통합 문서에서 분석 확장 프로그램을 사용하는 방법에 대한 자세한 내용은 _Tableau Desktop 및 웹 작성 도움말_의 [분석 확장 프로그램에 식 전달](https://help.tableau.com/current/pro/desktop/ko-kr/r_connection_manage.htm)을 참조하십시오.

## 사용자에게 미치는 영향

Rserve 연결을 HTTP로 마이그레이션한 후에는 작성자와 비즈니스 사용자에게 미치는 영향이 거의 없거나 전혀 없어야 합니다.성능이 빨라질 수 있고 함수 탐색기에 액세스할 수 있다는 점 외에는 분석 환경이 변경되지 않습니다.기존 콘텐츠는 연결이 업데이트된 후에도 계속 작동합니다.

## 1단계: Rserve용 HTTP 끝점 설정

Rserve를 TCP에서 HTTP로 마이그레이션하려면 기존 Rserve 연결을 분석 확장 프로그램 API를 통해 작동하는 연결로 바꿉니다.분석 확장 프로그램 API, 특히 `/info` 및 `/evaluate` 끝점을 구현하는 한, 어떤 방법이든 사용할 수 있습니다.

이 섹션에서 설명하는 방법인 [RestRserve](https://restrserve.org/)를 사용하는 것이 좋습니다.또는 [Posit Connect](https://docs.posit.co/connect/admin/integrations/tableau/)(이전의 RStudio Connect)를 R 통합으로 사용할 수 있지만, 이 방법을 사용하려면 기존 통합 문서를 변경해야 합니다.

RestRserve를 사용하는 예는 Tableau 분석 확장 프로그램 API GitHub 사이트의 [예제 - RestRserve(영문)](https://tableau.github.io/analytics-extensions-api/docs/ae_example_rserve.html "GitHub의 RestRserve 예")을 참조하십시오.

## 2단계: Rserve 연결 바꾸기 또는 업데이트

새 Rserve 연결은 기본적으로 HTTP를 사용합니다.HTTP와 TCP 간에 연결을 전환하려면 Rserve 연결 대화 상자의 오른쪽 상단에서 TCP 사용 또는 HTTP 사용을 클릭합니다.옵션은 구성된 연결 유형에 따라 변경됩니다.기본 HTTP 연결의 경우 대화 상자는 다음과 같이 표시됩니다.

![오른쪽 상단에 TCP 사용 링크가 있고 연결 이름, 호스트 이름, 포트, 사용자 이름 및 비밀번호 필드가 있는 새 Rserve HTTP 연결 대화 상자입니다.](/tableau/current/ko-kr/online/ko-kr/Img/rserve-http-connection-dialog.png)

다음 두 가지 방법 중 하나로 HTTP Rserve 연결로 전환합니다.

- **새 연결 만들기**: 기존 TCP 연결은 그대로 두고 연결 유형으로 Rserve를 선택하여 새 연결을 만듭니다. 기본값은 HTTP입니다.
    
    이 방법을 사용하면 하나 이상의 통합 문서에서 새 연결을 만들고 테스트하여 예상대로 작동하는지 확인할 수 있습니다.그런 다음 각 통합 문서를 이전 연결에서 새 연결로 전환해야 합니다.모든 통합 문서가 새 연결을 사용하도록 업데이트되면 이전 연결을 삭제할 수 있습니다.
    
    자세한 내용은 [분석 확장 프로그램에 대한 연결 구성](https://help.tableau.com/current/online/ko-kr/config_r_tabpy.htm#configure-analytics-extensions-settings)을 참조하십시오.
    
    또는
- **기존 연결 편집**: 기존 Rserve 연결을 편집하고 HTTP 사용을 클릭하여 TCP에서 HTTP로 변경합니다.
    
    이 방법을 사용하면 기존 Rserve 연결을 편집하여 모든 통합 문서를 빠르게 업데이트할 수 있습니다.편집 후 기존 연결을 사용하는 모든 통합 문서는 업데이트된 HTTP 연결을 자동으로 사용하게 됩니다.
    
    **중요**: 기존 연결을 편집하면 해당 연결을 사용하는 모든 통합 문서가 즉시 HTTP로 전환됩니다.따라서 기존 연결을 편집하기 전에 단일 통합 문서를 사용하여 새 HTTP 끝점을 테스트해야 합니다.

## 3단계: 통합 문서 연결 업데이트

기존 연결을 편집하는 대신 새 연결을 만든 경우 새 HTTP 연결이 작동하는지 테스트하여 확인한 후 Rserve 분석 확장 프로그램을 사용하는 각 통합 문서의 연결을 업데이트합니다.Desktop 및 웹 작성 도움말의 단계를 따라 수동으로 수행하거나 [통합 문서의 분석 확장 프로그램 업데이트](https://help.tableau.com/current/api/rest_api/ko-kr/REST/TAG/index.html#tag/Analytics-Extensions-Settings-Methods/operation/AnalyticsExtensionsService_updateWorkbookWithConnection) API 메서드를 사용하여 프로세스를 자동화할 수 있습니다.