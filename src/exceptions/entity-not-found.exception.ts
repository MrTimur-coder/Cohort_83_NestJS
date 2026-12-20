import { HttpException} from '@nestjs/common'

export class EntityNotFoundException extends HttpException{
    constructor(entityTitle: string, id?: number){
        if(id){
            super(`${entityTitle} with id ${id} is not found!`, 400)
        } else{
            super(`There is no single ${entityTitle} in the DB`, 404)
        }
    }
}