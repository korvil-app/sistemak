#!/usr/bin/env python3
"""SISTEMA K agenda listar-agenda: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"SISTEMA K","categoria":"agenda","funcao":"listar-agenda","resultado":"listar-agenda: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))
