import { contactUsTypes, navbarOptionsTypes, rrssOptionsTypes } from '@/types/types'
import { Home, Person, PersonAdd, Instagram } from '@mui/icons-material'

export const containerWidth = 'xl'

export const cookiesName = 'bkBtM0NvMGsmMw'

export const authorizationLocal =
  'Bearer Y29kZSBiYXNlNjQgZGUgU3ViQHNUQCBkMyAmbmYwQ2FTQHMgQXVUMFJpWkB0STBuIENvTjNYVGkwTiBAUGkgREBUQSAwTmx5IExvQ0Fs'

export const statusUser = ['Activo', 'Inactivo', 'Suspendido']

export const contactUsInit: contactUsTypes = {
  full_name: '',
  email: '',
  message: '',
  accept_policies: false
}

export const navbarOptions: navbarOptionsTypes[] = [
  {
    id: 1,
    option: 'NOSOTROS',
    url: '#about-us'
  },
  {
    id: 2,
    option: 'HORARIOS',
    url: '#schedule'
  },
  {
    id: 3,
    option: 'GALERÍA',
    url: '#gallery'
  },
  {
    id: 4,
    option: 'CONTACTOS',
    url: '#contact-us'
  }
]

export const dashboardSidebar = [
  { id: 1, name: 'Inicio', icon: Home, url: '/console/home' },
  { id: 3, name: 'Usuarios', icon: Person, url: '/console/users' },
  { id: 4, name: 'Roles', icon: PersonAdd, url: '/console/roles' }
]

export const rrssOptions: rrssOptionsTypes[] = [
  {
    id: 1,
    icon: Instagram,
    href: 'https://www.instagram.com/connectiondancesc/'
  }
  // {
  //   id: 2,
  //   icon: FacebookIcon,
  //   href: ''
  // },
  // {
  //   id: 3,
  //   icon: TiktokIcon,
  //   href: ''
  // }
]
