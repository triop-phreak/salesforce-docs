---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 433350383a39fa1b375cd02085767370e0f2325be174c4b3b5c531f0fe1caab9
title: 쿼리 성능 저하
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/rmt-incidents-slow-query.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/rmt-incidents-slow-query.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 51edaca45e7e612962918508bef4861aaccadd752c93b1c500c87e2b2467b524
description: Understand and configure slow query incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 쿼리 성능 저하 인시던트

_쿼리 성능 저하_ 인시던트는 데이터 쿼리를 완료하는 시간이 너무 긴 경우 트리거됩니다. 기본적으로 쿼리 성능 저하 인시던트는 데이터 쿼리를 실행하는 데 30초 이상 소요되는 경우 경고를 트리거합니다.

RMT 서버 웹 인터페이스를 사용하거나 `config.json` 구성 파일을 업데이트하여 임계값을 구성할 수 있습니다.

쿼리 성능 저하 인시던트의 임계값을 설정하려면 **관리** 메뉴에서 **구성**을 선택하고 **인시던트** 탭으로 이동합니다.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>키</th><th>필수?</th><th>설명</th></tr></thead><tbody><tr><td><b>심각도</b></td><td>필수</td><td><p><a href="https://help.tableau.com/current/server-linux/ko-kr/rmt-incidents-index-incidents.htm#incident-severity-levels">인시던트 심각도 수준</a>을 참조하십시오.</p></td></tr><tr><td><b>기간</b></td><td>필수</td><td>쿼리 성능 저하로 간주되는 최소 기간입니다. 값은 초 단위를 사용합니다.</td></tr></tbody></table>

쿼리 성능 저하 인시던트를 정의하는 예제 `config.json` 조각은 다음과 같습니다.

```
{  
 "monitoring":  {  
    "incidents":  {  
      "triggers":  [  
        {  
          "counter":  "DataQueryDuration",  
          "severity":  "critical",  
          "threshold":  45000  
        }  
      ]  
    }  
  }  
}
```

이 쿼리 성능 저하는 데이터 쿼리를 실행하는 데 45초 이상 소요될 경우 트리거됩니다.

인시던트는 환경별로 구성될 수 있습니다. 예를 들어 식별자가 “staging-environment”인 환경에서 데이터 쿼리를 실행하는 데 30초 넘게 소요되는 경우 경고를 트리거하려면 다음과 같은 구성을 사용합니다.

```
{  
  "environments":  {  
    "staging-environment":  {  
     "monitoring":  {  
       "incidents":  {  
          "triggers":  [  
            {  
              "counter":  "DataQueryDuration",  
              "severity":  "warning",  
              "threshold":  30000  
            }  
          ]  
        }  
      }  
    }  
  }  
}
```

| 키 | 데이터 유형 | 필수? | 설명 |
| --- | --- | --- | --- |
| `counter` | 문자열 | 필수 | 쿼리 성능 저하 인시던트는 `DataQueryDuration` 식별자를 사용합니다. |
| `severity` | 문자열 | 선택 사항 | [인시던트 심각도 수준](https://help.tableau.com/current/server-linux/ko-kr/rmt-incidents-index-incidents.htm#incident-severity-levels)을 참조하십시오. 기본값: `Warning` |
| `threshold` | 숫자 | 필수 | 쿼리 성능 저하로 간주되는 최소 기간입니다. 값은 밀리초 단위를 사용합니다. |

## 이 작업을 수행할 수 있는 사용자

Resource Monitoring Tool 관리자 또는 **서버/환경 관리** 역할이 있는 Resource Monitoring Tool 사용자