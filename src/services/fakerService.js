import { faker } from '@faker-js/faker/locale/pt_BR'

export function generateUsers(count) {
  return Array.from({ length: count }, () => ({
    id: faker.string.uuid(),
    nome: faker.person.fullName(),
    email: faker.internet.email(),
    telefone: faker.phone.number({ style: 'national' }),
    dataNascimento: faker.date.birthdate().toISOString().split('T')[0],
    endereco: {
      logradouro: faker.location.streetAddress(),
      cidade: faker.location.city(),
      estado: faker.location.state(),
      cep: faker.location.zipCode('#####-###'),
    },
  }))
}

export function generateCompanies(count) {
  return Array.from({ length: count }, () => ({
    id: faker.string.uuid(),
    nome: faker.company.name(),
    setor: faker.company.buzzPhrase(),
    telefone: faker.phone.number({ style: 'national' }),
    localizacao: {
      cidade: faker.location.city(),
      estado: faker.location.state(),
    },
  }))
}

export function generateProducts(count) {
  return Array.from({ length: count }, () => ({
    id: faker.string.uuid(),
    nome: faker.commerce.productName(),
    descricao: faker.commerce.productDescription(),
    preco: parseFloat(faker.commerce.price()),
    categoria: faker.commerce.department(),
  }))
}

export function generateAddresses(count) {
  return Array.from({ length: count }, () => ({
    id: faker.string.uuid(),
    logradouro: faker.location.street(),
    numero: faker.location.buildingNumber(),
    bairro: faker.location.secondaryAddress(),
    cidade: faker.location.city(),
    estado: faker.location.state(),
    cep: faker.location.zipCode('#####-###'),
  }))
}
