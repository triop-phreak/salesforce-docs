---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 314e1db3130b56b8808bac5db7ed44f00869bcd2ef56a9cb6a79b588a5bbfb87
title: 명령줄에서 흐름 출력 파일 새로 고침
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/prep/prep_run_commandline.md
canonical_url: https://help.tableau.com/current/prep/ko-kr/prep_run_commandline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0980e50b6dd78d2b2da13b1aea98d84b3e5f6f8ddb56273e7ae63f1489ad9813
description: Refresh flow output files from the command line in Tableau Prep Builder.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 명령줄에서 흐름 출력 파일 새로 고침

_Tableau Prep Builder에서만 지원됩니다._

Tableau Prep Builder에서 흐름을 실행하는 대신 명령줄에서 흐름을 실행하여 흐름 출력을 새로 고칠 수 있습니다. 이 방법을 사용하면 한 번에 한 흐름만 실행할 수 있습니다. 이 옵션은 Tableau Prep Builder가 설치되어 있는 Windows 및 Mac 컴퓨터에서 모두 사용할 수 있습니다.

Tableau Prep에서 지원되는 모든 명령줄 옵션 목록은 [Tableau Prep 명령줄 참조서](https://help.tableau.com/current/prep/ko-kr/prep_command_line_reference.htm)를 참조하십시오.

**참고**: LBLM(로그인 기반 라이선스 관리)을 사용하는 경우 Tableau Prep을 정기적으로 열고 활성화하는 데 사용한 Tableau Server 환경이나 Tableau Cloud 사이트에 로그인하십시오. 그렇지 않으면 임대가 만료되어 명령줄을 통해 실행되는 흐름이 실패할 수 있습니다. 관리자에게 문의하여 임대 기간을 최대 길이로 변경할 수도 있습니다. [로그인 기반 라이선스 관리](https://help.tableau.com/current/server/ko-kr/license_lblm.htm)에서 자세한 내용을 참조하십시오.

**커넥터 제한 사항:**

- **JDBC 또는 ODBC 커넥터**: 이러한 커넥터를 포함하는 흐름은 버전 2019.2.3부터 명령줄에서 실행할 수 있습니다.
- **클라우드 커넥터**: Google BigQuery와 같은 클라우드 커넥터를 포함하는 흐름은 명령줄에서 실행할 수 없습니다. 대신 흐름을 수동으로 실행하거나 Tableau Prep Conductor를 사용하여 Tableau Server 또는 Tableau Cloud에서 일정에 따라 흐름을 실행해야 합니다. 자세한 내용은 [흐름 데이터를 최신 상태로 유지](https://help.tableau.com/current/prep/ko-kr/prep_conductor_overview.htm)를 참조하십시오.
- **SSO(Single Sign-On) 인증**: SSO 인증을 사용하는 경우 명령줄에서 흐름을 실행하는 것은 지원되지 않습니다. 대신 Tableau Prep Builder에서 흐름을 실행할 수 있습니다.
- **다단계 인증**: Tableau Prep CLI(명령줄 인터페이스)는 Tableau에서 MFA(다단계 인증)를 지원하지 않습니다. 자세한 내용은 Tableau 기술 자료의 [Tableau Cloud에서 MFA를 사용하도록 설정한 후 명령줄을 사용하여 Tableau Prep 플로를 게시할 수 없음](https://help.salesforce.com/s/articleView?id=001534203&type=1)을 참조하십시오.

Windows 컴퓨터의 경우 Windows 작업 스케줄러를 사용하여 이 프로세스의 일정을 설정할 수도 있습니다. 자세한 내용은 Microsoft 온라인 도움말에서 [작업 스케줄러](https://docs.microsoft.com/ko-kr/windows/desktop/taskschd/task-scheduler-start-page)를 참조하십시오.

명령줄에서 흐름을 실행하면 Tableau Prep Builder가 Tableau Prep Builder에 지정된 출력 단계에 대한 설정을 사용하여 흐름에 대한 모든 출력을 새로 고칩니다. 출력 위치를 지정하는 방법에 대한 자세한 내용은 [데이터 추출 파일 만들기 및 게시된 데이터 원본](https://help.tableau.com/current/prep/ko-kr/prep_save_share.htm#Extract)를 참조하십시오. 쓰기 옵션(버전 2020.2.1 이상) 설정에 대한 자세한 내용은 [쓰기 옵션 구성](https://help.tableau.com/current/prep/ko-kr/prep_incremental_refresh.htm#flow-writeoptions)을 참조하십시오.

## 흐름 실행 전

명령줄에서 흐름을 실행하려면 흐름을 실행하는 컴퓨터에 대한 관리자 권한이 필요하고 다음과 같은 정보가 필요합니다.

- Tableau Prep Builder가 설치되어 있는 경로
- 데이터베이스에 연결하고 출력 파일을 서버 또는 데이터베이스에 게시하는 경우(버전 2020.3.1 이상) - 모든 필수 자격 증명을 포함하는 자격 증명 .json 파일
- Tableau 흐름 파일(.tfl)이 위치한 경로

### 자격 증명 .json 파일 요구 사항

**참고:** 흐름이 로컬 파일, 네트워크 공유에 저장된 파일 또는 Windows 인증(SSPI)을 사용하는 입력 파일에 연결하고 이러한 파일에 출력하는 경우 자격 증명 .json 파일에 필요하지 않습니다. Windows 인증에 대한 자세한 내용은 Microsoft 온라인 도움말에서 [SSPI Model(SSPI 모델)](https://docs.microsoft.com/ko-kr/windows/desktop/SecAuthN/sspi-model)을 참조하십시오.

Tableau Prep Builder는 원격 연결이 있을 때 흐름 파일과 자격 증명 .json 파일의 정보를 사용하여 흐름을 실행합니다. 예를 들어 원격 연결의 데이터베이스 이름과 출력 파일의 프로젝트 이름은 흐름에서 가져오고 서버 이름과 로그인 자격 증명은 자격 증명 .json 파일에서 가져옵니다.

- 파일을 다시 사용할 계획이라면 Tableau Prep Builder 설치 프로세스에서 덮어쓰지 않는 폴더에 파일을 저장하십시오.
- 다음 중 하나가 포함된 흐름을 실행하는 경우 연결에 필요한 자격 증명이 포함된 .json 파일을 포함해야 합니다.
    - 데이터베이스 파일 또는 게시된 데이터 원본에 연결합니다.
    - 출력이 서버 또는 데이터베이스(버전 2020.3.1 이상)에 게시됩니다.
    - 흐름에 Rserve 또는 TabPy용 스크립트 단계가 포함됩니다. .json 파일에는 이러한 서비스에 연결하는 데 필요한 자격 증명이 포함되어야 합니다. 자세한 내용은 아래에서 사용 중인 버전의 배열 요구 사항을 참조하십시오.
- 흐름에 지정된 자격 증명과 .json 파일에 포함된 자격 증명은 일치해야 하며 그렇지 않으면 흐름이 실행되지 않습니다.
- 프로세스를 실행할 때 호스트 이름, 포트 및 사용자 이름이 Tableau 흐름 파일(.tfl)에서 일치하는 연결을 찾는 데 사용되며 프로세스를 실행하기 전에 업데이트됩니다. 포트 ID와 사이트 ID는 연결에 이 정보가 필요하지 않은 경우 선택 사항입니다.
- 게시된 데이터 원본에 연결하는 경우 hostname, contentUrl 및 port(http의 경우 80, https의 경우 443)를 입력 연결에 포함합니다. hostname은 Tableau 흐름 파일(.tfl)에서 일치하는 연결을 찾는 데 필요하고 contentUrl 및 port는 서버에 대한 연결을 설정하는 데 사용됩니다.
- Tableau Cloud에 연결하는 경우 연결하는 포드의 입력 연결에 포트(80 또는 443)를 포함합니다. 그리고 서버 연결 URl에 online.tableau.com과 함께 해당하는 포드 접두사가 포함되어 있는지 확인합니다. Tableau Cloud에 대한 자세한 내용은 Tableau Cloud 도움말에서 [Tableau Cloud에 대한 Tableau Bridge 연결](https://help.tableau.com/current/online/ko-kr/to_keep_data_fresh.htm#tableau-bridge-connections-to-tableau-online)을 참조하십시오.
- (버전 2021.4.1 이상) 흐름에 매개 변수를 포함하는 경우 명령줄에서 매개 변수 재정의 .json 파일을 만들고 포함하여 매개 변수 값을 현재 기본값에서 변경할 수 있습니다. 자세한 내용은 [매개 변수 값을 포함하는 흐름 실행](#flow_parameters)을 참조하십시오.

Tableau Prep Builder 버전에 따라 자격 증명 정보의 형식이 다를 수 있습니다. 아래 탭을 클릭하여 Tableau Prep Builder 버전에 대한 자격 증명 형식을 확인하십시오.

연결에 따라 서버 자격 증명, 데이터베이스 자격 증명 또는 둘 다를 포함합니다. 흐름이 동일한 서버 또는 데이터베이스에 연결하고 출력하는 경우 .json 파일에 단일 블록만 포함하면 됩니다. 다른 자격 증명을 사용하는 서버 또는 데이터베이스에 연결하는 경우 쉼표로 구분된 배열을 사용합니다.

<table class="simple-table"><colgroup><col style="width: 264px;"><col><col></colgroup><tbody><tr><th>서버 연결</th><th>데이터베이스 연결</th><th>Rserver 또는 Tableau Python 연결</th></tr><tr><td><p>연결 블록 이름: "tableauServerConnections"</p><p>다음 데이터를 쿼리에 포함합니다.</p><ul><li>serverUrl(서버 이름) Tableau Cloud의 경우 online.tableau.com과 함께 해당하는 포드 접두사를 포함합니다. 예: "https://10az.online.tableau.com"</li><li>contentUrl(사이트 ID. Tableau Server 또는 Tableau Cloud의 경우 URL에서 /site/ 뒤에 표시됩니다. 예를 들어 "https://my.server/#/site/mysite"는 <code>"contentUrl": "mysite"</code>를 설정합니다.)</li><li>port(포트 ID)</li><li>username</li><li>password</li></ul></td><td><p>연결 블록 이름: "databaseConnections"</p><p>다음 데이터를 쿼리에 포함합니다.</p><ul><li>hostname(서버 이름)</li><li>port(포트 ID)</li><li>username</li><li>password</li></ul></td><td><p>흐름에 R 또는 TabPy용 스크립트 단계가 포함된 경우에만 이 배열을 포함합니다.</p><p>연결 블록 이름: "extensions"</p><p>다음 데이터를 쿼리에 포함합니다.</p><ul><li>extensionName: <code>"rSupport"</code> 또는 <code>"pythonSupport"</code>를 지정합니다.</li><li>regular: "host"및 "port"를 포함합니다. 해당하는 경우 "username" 또는 "sslCertificate"를 포함할 수 있습니다(공개 .pem 파일의 내용은 base64 문자열로 인코딩됨).</li><li>sensitive: 사용하는 경우 "password"를 포함합니다. 그렇지 않으면 빈 배열을 포함합니다.</li></ul></td></tr></tbody></table>

**참고**: 서버 연결의 경우 .json 파일에 ContentUrl이 항상 필요합니다. 기본 사이트(예: "https://my.server/#/site/")에 연결하는 경우 ContentUrl을 공백으로 설정합니다. 예: `"contentUrl": ""`

### 매개 변수 값을 포함하는 흐름 실행

_Tableau Prep Builder 버전 2021.4.1 이상에서 지원됩니다._

매개 변수 값을 포함하는 명령줄에서 흐름을 실행하려면 사용할 매개 변수 값을 포함하는 매개 변수 재정의 .json 파일을 만들 수 있습니다. 이러한 값은 매개 변수에 대해 정의된 현재 값(기본값)을 재정의합니다.

이 파일은 credentials.json 파일과 분리된 파일이며 매개 변수 이름과 값을 포함합니다.

**참고**: 버전 2022.1.1부터 매개 변수 값을 따옴표로 묶지 않아도 됩니다. 이전 버전에서는 모든 매개 변수 이름과 값을 따옴표 안에 포함해야 합니다.

**예**:

{
    "Parameter 1": Value 1,
    "Number Parameter": 40,
    "Boolean Parameter": True
}				

흐름을 실행할 때 명령줄에 -p--parameters와 파일 이름을 포함하십시오.

**예:**

**Windows**

```
 "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat -t "path\to\[your flow file name].tfl" -p|--parameters parameters.override.json
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -t path/to/[your flow file name].tfl -p|--parameters parameters.override.json
```

### 예

이 섹션에서는 자격 증명 .json 요구 사항에 따라 만들 수 있는 서로 다른 자격 증명 파일의 예를 보여 줍니다.

#### 서버 연결에 연결

이 예는 동일한 자격 증명을 사용하는 서버 연결에 연결하고 출력하는 .json 자격 증명 파일을 보여 줍니다.

{
 "tableauServerConnections":\[
   {
    "serverUrl":"https://my.server",
    "contentUrl": "mysite",
    "port":443,
    "username": "jsmith",
    "password": "passw0rd$"
   }
 \]
}				

#### 서버에 연결 및 데이터베이스 연결에 출력

이 예는 서버 연결에 연결하고 데이터베이스 연결에 출력하는 .json 자격 증명 파일을 보여 줍니다.

{
 "tableauServerConnections":\[
   {
    "serverUrl":"https://my.server",
    "contentUrl": "mysite",
    "port":443,
    "username": "jsmith",
    "password": "passw0rd$"
   }
\],
 "databaseConnections":\[
   {
    "hostname":"example123.redshift.amazonaws.com",
    "port":"5439",
    "username":"jsmith",
    "password":"p@s$w0rd!"
   }
 \]
}

#### 흐름에 Rserve 및 TabPy 스크립트 연결과 데이터베이스 연결에 대한 출력이 포함됨

이 예는 Rserve 및 Tabpy 자격 증명을 포함하고 데이터베이스 연결에 출력하는 .json 자격 증명 파일을 보여 줍니다.

{
 "extensions": \[
    {
	  "extensionName": "rSupport",
	  "regular": {
		"host": "localhost",
		"port": "9000",
		"username": "jsmith"
	},
	"sensitive": {	
	  "password": "pwd"	
	}
   },
   {
	"extensionName": "pythonSupport",
	"regular": {
	  "host": "localhost",
	  "port": "9000"
	},
	"sensitive": {
	}
   }
 \],										
 "databaseConnections":\[
   {
    "hostname":"example123.redshift.amazonaws.com",
    "port": "5439",
    "username": "jsmith",
    "password": "p@s$w0rd!"
   },
   {
    "hostname":"mysql.mydb.tsi.lan",
    "port": "3306",
    "username": "jsmith",
    "password": "mspa$$w0rd"
   }
 \]
}			

#### 다른 데이터베이스 연결에 연결하고 출력 게시

이 예는 다른 데이터베이스 연결에 연결하고 출력하는 .json 자격 증명 파일을 보여 줍니다.

{
 "databaseConnections":\[
{
  "hostname":"example123.redshift.amazonaws.com",
  "port": "5439",
  "username": "jsmith",
  "password": "p@s$w0rd!"
 },
 {
   "hostname":"mysql.mydb.tsi.lan",
   "port": "3306",
   "username": "jsmith",
   "password": "mspa$$w0rd"
  }
 \]
}			

입력 및 출력 연결에 대한 배열을 입력합니다.

**참고**: Tableau Prep Builder 버전 2018.2.2~2018.3.1을 사용하는 경우 흐름에 입력 또는 출력에 대한 원격 연결이 없는 경우에도 항상 "inputConnections" 및 "outputConnections" 배열이 포함되어야 합니다. 이러한 배열은 비워 두면 됩니다. Tableau Prep Builder 버전 2018.3.2 이상을 사용하는 경우 빈 배열을 포함하지 않아도 됩니다.

<table class="simple-table"><colgroup><col style="width: 260px;"><col><col></colgroup><tbody><tr><th>입력 연결</th><th>출력 연결</th><th>Rserver 또는 Tableau Python 연결</th></tr><tr><td><ul><li>hostname(서버 이름)</li><li>contentUrl(게시된 데이터 원본의 경우 항상 필요합니다. 설명은 <span class="uicontrol">출력 연결</span>을 참조하십시오.)</li><li>port(포트 ID)</li><li>username</li><li>password</li></ul></td><td><ul><li>serverUrl</li><li>contentUrl(사이트 ID. Tableau Server 또는 Tableau Cloud의 경우 URL에서 /site/ 뒤에 표시됩니다. 예를 들어 "https://my.server/#/site/mysite"는 <code>"contentUrl": "mysite"</code>를 설정합니다.)</li><li>username</li><li>password</li></ul></td><td><p>흐름에 비밀번호가 필요한 R 또는 TabPy용 스크립트 단계가 포함된 경우에만 이 배열을 포함합니다.</p><ul><li>extensionName: <code>"rSupport"</code> 또는 <code>"pythonSupport"</code>를 지정합니다.</li><li>credentials: "password"를 포함합니다.</li></ul></td></tr></tbody></table>

### 예

이 섹션에서는 자격 증명 .json 요구 사항에 따라 만들 수 있는 두 가지 서로 다른 자격 증명 파일의 예를 보여 줍니다.

#### 게시된 데이터 원본에 연결

이 예에서는 게시된 데이터 원본에 연결하고 사이트 ID를 포함하는 서버로 데이터를 출력하는 .json 자격 증명 파일을 보여 줍니다.

**참고**: inputConnection 또는 outputConnection에서 기본 사이트(예: "https://my.server/#/site/")를 사용하는 경우 ContentUrl을 비워 두십시오. 예: `"contentUrl": ""`

{ 
  "inputConnections":\[
    {
     "hostname":"https://my.server",
     "contentUrl": "mysite",
     "port":443,								
     "username": "jsmith",
     "password": "passw0rd$"
    }
 \],
  "outputConnections":\[
    {
     "serverUrl":"https://my.server",
     "contentUrl":"mysite",
     "username":"jsmith",
     "password":"passw0rd$"
    }
 \]
}

#### 두 데이터베이스에 연결

이 예에서는 MySQL 및 Oracle에 연결하고 사이트 ID를 포함하는 서버로 데이터를 출력하는 .json 자격 증명 파일을 보여 줍니다.

{ 
  "inputConnections":\[
    {
     "hostname":"mysql.example.lan",
     "port":1234,
     "username": "jsmith",				
     "password": "passw0rd"
  },
    {
     "hostname":"Oracle.example.lan",
     "port":5678,
     "username": "jsmith",				
     "password": "passw0rd" 
  }
\], 
  "outputConnections":\[
    {
     "serverUrl":"http://my.server",
     "contentUrl":"mysite",
     "username":"jsmith",
     "password":"passw0rd$"
    } 
  \]
}

#### 흐름에 Rserve 및 TabPy용 스크립트 단계가 포함되며 데이터베이스에 연결됨

이 예에서는 Rserve 및 TabPy 서비스에 대한 비밀번호를 포함하고 MySQL에 연결하는 .json 자격 증명 파일을 보여줍니다.

{ 
  "inputConnections":\[
    {
     "hostname":"mysql.example.lan",
     "port":1234,
     "username": "jsmith",				
     "password": "passw0rd"
  }
\], 
  "extensions":\[
    {
     "extensionName":"rSupport",
     "credentials":{
     "password":"pwd",
    }
  },
   {
	"extensionName" : "pythonSupport",
	"credentials": {
	"password": "pwd"
	}
   } 
  \]
}

### 자격 증명 파일을 만들기 위한 팁

흐름을 실행할 때 오류를 방지하려면 자격 증명 파일이 다음 지침을 준수하는지 확인하십시오.

- Tableau Prep Builder 버전 2018.2.2~2018.3.1을 사용하는 경우 흐름에 입력 또는 출력에 대한 원격 연결이 없는 경우에도 항상 "inputConnections" 및 "outputConnections" 배열이 포함되어야 합니다. 이러한 배열은 비워 두면 됩니다.
    
    Tableau Prep Builder 버전 2018.3.2 이상을 사용하는 경우 빈 배열을 포함하지 않아도 됩니다.
    
    - 원격 입력 연결이 없습니까? .json 파일의 맨 위에 다음 구문을 포함시키십시오.
        
        {
         "inputConnections":\[
          \],
    - 원격 출력 연결이 없습니까? .json 파일의 맨 아래에 다음 구문을 포함시키십시오.
    
    "outputConnections":\[
      \]
    }
- 입력 연결에 대한 포트 ID가 없거나 포트가 서버 이름의 일부로 지정되었습니다.
    
    연결에 대한 포트 ID가 없는 경우 .json 파일에 `"port":xxxx,` 참조를 포함시키지 마십시오. `"port": ""`도 안 됩니다. 서버 이름에 포트 ID가 포함되어 있으면 호스트 이름에 포트 ID를 포함시킵니다. 예: `"hostname": "mssql.example.lan,1234"`
- `"serverUrl":` 참조 시 주소 끝에 "/"를 포함시키지 마십시오. 예를 들어 `"serverUrl": "http://server/"`가 아니라 `"serverUrl": "http://server"`를 사용해야 합니다.
- 입력 또는 출력 연결이 여러 개인 경우 파일에 각각의 연결에 대한 자격 증명을 포함시키십시오.
- 게시된 데이터 원본에 연결하는 경우 hostname과 contentUrl을 입력 연결에 포함해야 합니다.

## 흐름 실행

> [!IMPORTANT]
> 
> **중요**: 아래의 예에서 "Tableau Prep" 버전 2019.1.2의 이름은 "Tableau Prep Builder"로 변경되었습니다. 이전 버전의 제품을 사용하는 경우 "Tableau Prep"을 대신 사용하십시오.

1. 관리자 자격으로 명령 프롬프트 또는 터미널 명령 프롬프트(MacOS)를 엽니다.
2. 아래 표시된 구문을 사용하여 다음 명령 중 하나를 실행합니다.
    
    - 흐름은 로컬 파일이나 네트워크 공유에 저장된 파일에 연결하고 로컬 파일, 네트워크 공유에 저장된 파일 또는 Windows 인증을 사용하는 파일에 게시합니다.
        
        **참고**: 네트워크 공유에 저장된 파일에 연결하거나 출력하는 경우 경로에 UNC 형식을 사용하십시오(예: \\\\서버\\경로\\파일 이름). 경로가 암호로 보호되어서는 안 됩니다.
        
        **Windows**
        
        ```
         "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat -t "path\to\[your flow file name].tfl"
        ```
        
        **Mac**
        
        ```
        /Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -t path/to/[your flow file name].tfl
        ```
    - 흐름은 데이터베이스에 연결하거나 서버에 게시합니다.
        
        **Windows**
        
        ```
        "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat -c "path\to\[your credential file name].json" -t "path\to\[your flow file name].tfl"
        ```
        
        **Mac**
        
        ```
        /Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -c path/to/[your credential file name].json -t path/to/[your flow file name].tfl
        ```
    - 흐름 파일 또는 자격 증명 파일이 네트워크 공유에 저장되어 있습니다(경로에 UNC 형식 사용: \\\\서버\\경로\\파일 이름).
        
        **Windows**
        
        ```
        "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat -c "\server\path\[your credential file name].json" -t "\server\path\[your flow file name].tfl"
        ```
        
        **Mac:** 네트워크 공유를 Finder의 /Volumes에 매핑하여 유지되도록 만든 후 `/Volumes/.../[your file]`을 사용하여 경로를 지정합니다.
        
        ```
        /Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -c /Volumes/.../[your credential file name].json -t path/to/[your flow file name].tfl
        ```

일반적인 오류와 해결 방법에 대해서는 [명령줄을 사용하여 흐름을 실행할 때 일반적인 오류](https://help.tableau.com/current/prep/ko-kr/prep_troubleshoot.htm#cli_common_errors)를 참조하십시오.

## 증분 새로 고침을 사용하여 흐름 실행

_Tableau Prep Builder 버전 2020.2.1 이상과 버전 2020.4부터 웹에서 지원됩니다. 흐름 출력을 Microsoft Excel에 기록하는 경우 증분 새로 고침은 현재 지원되지 않습니다._

서버에서 Tableau Prep Conductor를 사용하여 흐름 실행을 예약하지 않는 경우 명령줄에서 증분 새로 고침을 사용하여 흐름을 실행할 수 있습니다. 아래 예에서 볼 수 있는 것처럼 명령줄에 `--incrementalRefresh` 매개 변수를 포함하면 됩니다.

**Windows**

```
 "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat --incrementalRefresh -t "path\to\[your flow file name].tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli --incrementalRefresh -t path/to/[your flow file name].tfl
```

흐름의 입력 단계에서 증분 새로 고침을 사용하고 증분 새로 고침 매개 변수가 올바르게 구성된 경우 Tableau Prep Builder는 다음을 수행합니다.

- 증분 새로 고침을 사용하는 흐름의 모든 입력은 증분 새로 고침을 사용하여 해당하는 모든 출력을 실행합니다.
- 흐름에 증분 새로 고침을 사용하는 입력이 없는 경우 모든 출력은 전체 새로 고침을 사용하여 실행됩니다. 메시지에 새로 고침 방법의 세부 정보가 표시됩니다.
- 흐름의 일부 단계에서 증분 새로 고침을 사용하는 경우 해당하는 출력은 증분 새로 고침을 사용하여 실행됩니다. 다른 출력은 전체 새로 고침을 사용하여 실행되고 메시지에 새로 고침 방법의 세부 정보가 표시됩니다.

증분 새로 고침을 사용하도록 흐름을 구성하는 것에 대한 자세한 내용은 [증분 새로 고침을 사용하여 흐름 데이터 새로 고치기](https://help.tableau.com/current/prep/ko-kr/prep_incremental_refresh.htm)를 참조하십시오.[증분 새로 고침을 사용하여 흐름 데이터 새로 고치기](https://help.tableau.com/current/prep/ko-kr/prep_incremental_refresh.htm)

## 명령 옵션

도움말 옵션을 보려면 명령줄에 `-h`를 포함시키십시오.

<table class="simple-table"><tbody><tr><th style="text-align: left;">명령 옵션</th><th style="text-align: left;">설명</th><th style="text-align: left;">참고</th></tr><tr><td><code>-c</code> , <code>--connections &lt;arg&gt;</code></td><td>자격 증명 파일에 대한 연결 경로입니다.</td><td>자격 증명 파일이 위치한 경로가 필요합니다.</td></tr><tr><td><code>-d</code>, <code>--debug</code></td><td>흐름 프로세스를 디버깅합니다.</td><td>흐름 새로 고침과 관련된 문제를 디버깅하는 데 도움이 되는 자세한 정보를 보려면 이 옵션을 포함시키십시오. 로그 파일은 <code>My Tableau Prep Builder Repository\Command Line Repository\Logs</code>에 저장됩니다.</td></tr><tr><td><code>-dsv</code>,<code> --disableSslValidation</code></td><td>SSL 유효성 검사 사용 안 함</td><td>인증서 검증을 수행하지 않고 흐름을 실행합니다. MacOS에서 이 옵션을 실행하는 경우 키 체인 사용자 및 비밀번호를 묻는 대화 상자가 표시될 수 있습니다. Tableau Prep Builder 버전 2019.3.2부터 이 추가 매개 변수를 전달하여 이 키 체인 대화 상자를 사용하지 않도록 설정할 수 있습니다. 예: /<code>Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -dsv -c path/to/[your credential file name].json -t path/to/[your flow file name].tfl</code></td></tr><tr><td><code>-h</code>, <code>--help</code></td><td>구문 옵션에 대한 도움말을 표시합니다.</td><td><p>도움말 옵션 또는 구문 오류에는 다음 정보가 표시됩니다.</p><pre xml:space="preserve">usage: tableau-prep-cli [-c &lt;arg&gt;] [-d]  [-h] [-t &lt;arg&gt;]</pre><pre xml:space="preserve">-c,--connections &lt;arg&gt;        Path to a file with all connection information</pre><pre xml:space="preserve">-d,--debug                    This option is for debugging</pre><pre xml:space="preserve">-dsv,--disableSslValidation   Disable SSL validation</pre><pre xml:space="preserve">-h,--help                     Print usage message</pre><pre xml:space="preserve">-inc,--incrementalRefresh     Run incremental refresh for all outputs that are configured to support it</pre><pre xml:space="preserve">-t,--tflFile &lt;arg&gt;            The Tableau Prep Builder flow file	</pre></td></tr><tr><td><code>-inc</code>, <code>--incrementalRefresh</code></td><td>증분 새로 고침을 사용하도록 구성된 모든 출력에 대해 증분 새로 고침을 실행합니다.</td><td><p>증분 새로 고침을 사용하도록 구성된 모든 입력에 대해 증분 새로 고침을 실행하려면 이 옵션을 포함합니다. 증분 새로 고침을 사용하면 Tableau Prep Builder가 흐름의 모든 행이 아니라 새 행만 검색하여 처리합니다.</p><p>입력 단계의 증분 새로 고침 구성 설정에 따라 증분식으로 실행할 수 있는 흐름 출력이 결정됩니다. 다른 모든 출력은 전체 새로 고침을 사용하여 실행되고 메시지에 새로 고침 방법의 세부 정보가 표시됩니다.</p><p>증분 새로 고침을 사용하여 흐름을 실행하는 것에 대한 자세한 내용은 <a href="https://help.tableau.com/current/prep/ko-kr/prep_incremental_refresh.htm" class="xref">증분 새로 고침을 사용하여 흐름 데이터 새로 고치기</a>를 참조하십시오.</p></td></tr><tr><td><code>-t</code>, <code>--tflFile &lt;arg&gt;</code></td><td>.tfl 흐름 파일</td><td>.tfl 흐름 파일이 위치한 경로가 필요합니다.</td></tr><tr><td><code>-p</code>, <code>--parameters	</code></td><td>매개 변수 재정의 .json 파일</td><td>흐름에 적용된 현재 매개 변수 값(기본값)을 재정의하려면 이 파일을 포함합니다. 흐름 매개 변수를 사용하는 방법에 대한 자세한 내용은 <a href="https://help.tableau.com/current/prep/ko-kr/prep_parameters.htm" class="xref">매개 변수 만들기 및 흐름에서 사용</a>을 참조하십시오.</td></tr></tbody></table>

## 구문 예제

아래 명령줄은 다음과 같은 기준을 사용하여 흐름을 실행하는 네 가지 서로 다른 예를 보여 줍니다.

- **Tableau Prep Builder 버전**: 2022.1.1
    
    > [!IMPORTANT]
    > 
    > **중요**: 아래의 예에서 Tableau Prep 버전 2019.1.2의 이름은 Tableau Prep Builder로 변경되었습니다. 이전 버전의 제품을 사용하는 경우 "Tableau Prep"을 대신 사용하십시오.
- **흐름 이름**: Flow1.tfl
- **흐름 위치**: C:\\Users\\jsmith\\문서\\내 Tableau Prep Builder 리포지토리\\흐름
- **자격 증명 파일 이름**: Flow 1.json
- **자격 증명 파일 위치**: C:\\Users\\jsmith\\Desktop\\Flow credentials
- **네트워크 공유에 저장된 자격 증명 파일 위치**: \\tsi.lan\\files\\Flow credentials

#### 흐름은 로컬 파일에 연결하여 로컬 파일에 게시합니다.

**Windows**

```
"\Program Files\Tableau\Tableau Prep Builder 2022.1.1\scripts"\tableau-prep-cli.bat -t "\C:\Users\jsmith\Documents\My Tableau Prep Builder Repository\Flows\Flow1.tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ 2022.1.1.app/Contents/scripts/./tableau-prep-cli -t /Users/jsmith/Documents/My\ Tableau\ Prep\ Builder\ Repository/Flows.Flow1.tfl
```

#### 흐름은 로컬 파일에 연결하여 로컬 파일에 게시하고 증분 새로 고침에 대해 짧은 형식을 사용합니다.

**Windows**

```
"\Program Files\Tableau\Tableau Prep Builder 2022.1.1\scripts"\tableau-prep-cli.bat -inc -t "\C:\Users\jsmith\Documents\My Tableau Prep Builder Repository\Flows\Flow1.tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ 2022.1.1.app/Contents/scripts/./tableau-prep-cli -inc -t /Users/jsmith/Documents/My\ Tableau\ Prep\ Builder\ Repository/Flows.Flow1.tfl
```

#### 흐름은 데이터베이스에 연결하여 서버에 게시합니다.

**Windows**

```
"\Program Files\Tableau\Tableau Prep Builder 2022.1.1\scripts"\tableau-prep-cli.bat -c "\C:\Users\jsmith\Desktop\Flow credentials\Flow1.json" -t "\C:\Users\jsmith\Documents\My Tableau Prep Builder Repository\Flows\Flow1.tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ 2022.1.1.app/Contents/scripts/./tableau-prep-cli -c /Users/jsmith/Desktop/Flow\ credentials/Flow1.json -t /Users/jsmith/Documents/My\ Tableau\ Prep\ Builder\ Repository/Flows.Flow1.tfl
```

#### 흐름은 서버에 게시하고 자격 증명 파일은 네트워크 공유에 저장되어 있습니다.

**Windows**

```
"\Program Files\Tableau\Tableau Prep Builder 2022.1.1\scripts"\tableau-prep-cli.bat -c "\\tsi.lan\files\Flow credentials\Flow1.json" -t "\C:\Users\jsmith\Documents\My Tableau Prep Builder Repository\Flows\Flow1.tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ 2022.1.1.app/Contents/scripts/./tableau-prep-cli -c /Volumes/files/Flow\ credentials/Flow1.json -t /Users/jsmith/Documents/My\ Tableau\ Prep\ Builder\ Repository/Flows.Flow1.tfl
```