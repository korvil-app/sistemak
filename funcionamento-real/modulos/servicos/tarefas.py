#!/usr/bin/env python3
"""SISTEMA K servicos tarefas: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"SISTEMA K","categoria":"servicos","funcao":"tarefas","resultado":"tarefas: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))
