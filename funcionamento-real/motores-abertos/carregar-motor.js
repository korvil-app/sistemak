// K-ONECTOR:motor:sistema-k — carrega o motor aberto da dona sob demanda (pesos no aparelho)
export const MOTOR={"ia": "SISTEMA K", "key": "sistema-k", "motor": "Capacitor", "licenca": "MIT", "fonte": "ionic-team/capacitor", "uso": "servicos/tecnologias virando app", "repo_dona": "sistemak", "regra": "arquivo do motor SO na dona; outras IAs so comando/link K-ONECTOR, sem duplicar arquivo inteiro", "pesos": "pesos grandes baixam uma vez no aparelho dele, nao pesam no repo"};
export async function carregarMotor(){return MOTOR}
