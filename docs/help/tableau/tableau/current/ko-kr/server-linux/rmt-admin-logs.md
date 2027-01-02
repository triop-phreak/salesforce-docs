---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 93335678ecdabaf8bcb2934a800ea3b3de92bf60f82b9f3100659d6c7df5a11d
title: Tableau Resource Monitoring Tool 로그 파일
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/rmt-admin-logs.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b82aaecd73f99094408ee1ae4339b6f40cf5e8ab820e96e8a49706f503b6fd69
description: Understand and collect Resource Monitoring Tool log files for support.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Resource Monitoring Tool 로그 파일

## 로그 파일

Tableau Resource Monitoring Tool에는 다수의 구성 요소가 있습니다. 각 구성 요소에는 자체 로그 파일 집합이 유지됩니다.

기본적으로 최대 1GB 파일 크기의 31개 로그 파일이 각 집합에 유지됩니다. 이 제한을 초과하는 로그 파일은 자동으로 삭제됩니다.

**참고:** 회사 가치인 평등에 맞추려는 노력의 일환으로 가능한 경우 비포용적인 용어를 변경했습니다. 특정 위치에서 용어를 변경하면 해당 변경이 너무 큰 영향을 미칠 수 있으므로 기존 용어를 유지합니다. 따라서 CLI 명령 및 옵션, 설치 폴더, 구성 파일 및 기타 인스턴스에는 계속해서 이러한 용어가 표시될 수 있습니다. 자세한 내용은 [Tableau 도움말 정보](https://help.tableau.com/current/tableau/ko-kr/about-tableau-help.htm)를 참조하십시오.

### 구성 요소

<table class="simple-table"><colgroup><col style="width: 31%;"><col style="width: 41%;"><col style="width: 26%;"></colgroup><thead><tr class="header"><th><p>구성 요소</p><p>RMT로 설치된 서비스에 대한 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/rmt-services.htm" class="xref">RMT(Resource Monitoring Tool) 서비스</a>를 참조하십시오.</p></th><th><p>로그 파일 위치</p><p><code style="font-weight: normal;">/var/opt/tableau/tabrmt/master/logs</code></p></th><th>설명</th></tr></thead><tbody><tr class="odd"><td>백그라운더</td><td><code>background\YYYYMMDD-pts.log</code></td><td>일반 백그라운드 프로세스에서 생성되는 로그입니다.</td></tr><tr class="even"><td>디렉터</td><td><code>director\YYYYMMDD-pts.log</code></td><td>일반 디렉터 백그라운드 프로세스에서 생성되는 로그입니다.</td></tr><tr class="odd"><td>호스트</td><td><code>host\YYYYMMDD.log</code></td><td>호스트에서 생성되는 로그입니다.</td></tr><tr class="even"><td>웹 서버</td><td><code>web\YYYYMMDD-pts.log</code></td><td>웹 서버에서 생성되는 로그입니다.</td></tr><tr class="even"><td>RabbitMQ(메시지 브로커)</td><td><code>rabbitmq/*.log</code></td><td>RabbbitMQ에서 생성된 로그</td></tr><tr class="even"><td>PostgreSQL(로컬 데이터 리포지토리)</td><td><code>pgsql/*.log and *.csv</code></td><td>로컬 PostgreSQL 데이터베이스에서 생성된 로그입니다.</td></tr></tbody></table>

### 보안 로그

보안 로깅은 버전 2025.3.4에서 추가되었습니다. 더 이전 버전의 RMT를 실행하는 경우 이러한 로그 또는 폴더가 표시되지 않습니다.

보안 로그에 대한 자세한 내용은 [Tableau Resource Monitoring Tool 보안 로그 파일](https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-logs-security.htm)을 참조하십시오.

고급 문제 해결 목적으로 추가적인 내부 작업에 대해 상세 로깅을 사용하도록 설정할 수 있습니다. 이러한 작업 로그는 연결된 구성 요소의 로그 디렉터리에 저장됩니다.

| 작업 | 로그 파일 위치 | 설명 |
| --- | --- | --- |
| 데이터베이스 | `logs\*\YYYYMMDD-ef.log` | 내부 데이터베이스 쿼리의 로그입니다. 기본적으로 이 로그에는 오류만 기록됩니다. `db.logLevel`을 `Debug` 이상으로 변경하여 설정합니다. |
| 메시지 큐 | `logs\*\YYYYMMDD-mq.log` | 내부 메시지 큐 통신의 로그입니다. 기본적으로 이 로그는 생성되지 않습니다. `mq.logLevel`을 `Debug` 이상으로 변경하여 설정합니다. |

## 로그 수준 구성

Resource Monitoring Tool 로그 수준을 조정하려면 다음 방법을 따르십시오.

- Resource Monitoring Tool 웹 인터페이스: 관리 메뉴에서 구성으로 이동하고 고급 탭을 선택합니다. 로그 수준을 설정할 수 있으며 데이터베이스 쿼리 및 메시지 큐 통신을 포함할지 여부도 지정할 수 있습니다.
    
    웹 인터페이스를 사용하여 설정할 수 있는 로그 수준:
    
    | 수준 |
    | --- |
    | 기본값: 정보, 경고, 오류 및 위험 수준을 포함합니다. |
    | 자세한 정보: 정보, 경고, 오류, 위험(기본값의 모든 항목) 및 디버그 수준을 포함합니다. |
- `config.json` 파일의 설정. 로그 수준은 각 구성 요소에 대해 독립적으로 구성됩니다. 기본 구성 파일 경로는 아래와 같습니다. 이 경로는 사용자의 설치 폴더에 따라 달라질 수 있습니다.
    
    <table class="simple-table"><colgroup><col style="width: 38%;"><col style="width: 61%;"></colgroup><thead><tr class="header"><th>설치</th><th>기본 위치</th></tr></thead><tbody><tr class="odd"><td><span class="mc-variable Variables.PT_server_long variable">Tableau Resource Monitoring Tool</span></td><td><li><code>/var/opt/tableau/tabrmt/master/config.json</code></li></td></tr><tr class="even"><td><span class="mc-variable Variables.PT_server_long variable">Tableau Resource Monitoring Tool</span> 에이전트</td><td><p><code>/var/opt/tableau/tabrmt/agent/config.json</code></p></td></tr></tbody></table>
    
    구성 파일을 사용하여 구성할 수 있는 로그 수준:
    
    | 수준 |
    | --- |
    | 추적 |
    | 디버그 |
    | 정보 |
    | 경고 |
    | 오류 |
    | 중요 |
    | 없음 |
    
    아래에 일부 기본 로그 수준 설정을 보여주는 조각이 나와 있습니다.
    
    ```
    {  
      "db":  {  
        "logLevel":  "Error"  
      },  
      "mq":  {  
        "logLevel":  "Warning"  
      },  
      "server":  {  
        "background":  {  
          "logLevel":  "Information"  
        },  
        "director":  {  
          "logLevel":  "Information"  
        },  
        "web":  {  
          "logLevel":  "Information"  
        }  
      }  
    }
    ```

### Tableau 고객 지원 팀에 로그 파일 보내기

Tableau 지원 팀과 작업할 때 로그 파일을 보내달라는 요청을 받은 경우 파일을 압축하여 보내십시오.

1. RMT 서버와 Resource Monitoring Tool 에이전트가 설치된 각 서버에 연결합니다.
2. 명령 프롬프트를 열고 `rmtadmin ziplogs <output file path>` 명령을 실행하여 로그 파일의 ZIP 아카이브를 만듭니다.
    
    Tableau에 로그 파일을 보내는 방법에 대한 자세한 내용은 [Tableau 기술 자료](https://kb.tableau.com/articles/howto/alternative-method-for-sending-large-files?lang=ko-kr)를 참조하십시오.

**참고:** 설치 로그 파일의 위치는 `/var/tmp/`입니다..

## 이 작업을 수행할 수 있는 사용자

Resource Monitoring Tool 관리자 또는 **서버/환경 관리** 역할이 있는 Resource Monitoring Tool 사용자

## 이 섹션의 다른 문서