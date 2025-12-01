import { Telefone, Endereco, Cliente, Empresa } from 'RI4Module'

const enderecoEmpresa = new Endereco('SP', 'São Paulo', 'Av Paulista', 1000)

const empresa = new Empresa('ABC LTDA', 'Mercado Online', '12.345.678/0001-90', enderecoEmpresa)

const tel1Empresa = new Telefone('11', '33334444')
const tel2Empresa = new Telefone('11', '55556666')
empresa.telefones.add(tel1Empresa)
empresa.telefones.add(tel2Empresa)

const endereco1 = new Endereco('SP', 'São José dos Campos', 'Av Andromeda', 899)
const cliente1 = new Cliente('João', '111.111.111-11', endereco1)
cliente1.telefones.add(new Telefone('99', '93999393'))
cliente1.telefones.add(new Telefone('99', '93999394'))
empresa.clientes.add(cliente1)

const endereco2 = new Endereco('RJ', 'Rio de Janeiro', 'Rua das Flores', 123)
const cliente2 = new Cliente('Maria', '222.222.222-22', endereco2)
cliente2.telefones.add(new Telefone('21', '98888888'))
cliente2.telefones.add(new Telefone('21', '97777777'))
empresa.clientes.add(cliente2)

const endereco3 = new Endereco('MG', 'Belo Horizonte', 'Av Afonso Pena', 456)
const cliente3 = new Cliente('Pedro', '333.333.333-33', endereco3)
cliente3.telefones.add(new Telefone('31', '96666666'))
cliente3.telefones.add(new Telefone('31', '95555555'))
empresa.clientes.add(cliente3)

const endereco4 = new Endereco('SP', 'Campinas', 'Rua Central', 789)
const cliente4 = new Cliente('Ana', '444.444.444-44', endereco4)
cliente4.telefones.add(new Telefone('19', '94444444'))
cliente4.telefones.add(new Telefone('19', '93333333'))
empresa.clientes.add(cliente4)

const endereco5 = new Endereco('RS', 'Porto Alegre', 'Av Ipiranga', 321)
const cliente5 = new Cliente('Carlos', '555.555.555-55', endereco5)
cliente5.telefones.add(new Telefone('51', '92222222'))
cliente5.telefones.add(new Telefone('51', '91111111'))
empresa.clientes.add(cliente5)

console.log(empresa.detalhe())
