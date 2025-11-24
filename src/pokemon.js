class Pokemon {
    static allPokemon = []
    #health = 100
    #level = 1
    constructor(name, type) {
        this.name = name
        this.type = type
    }
    getHealth() {
        return this.#health
    }
    getLevel() {
        return this.#level
    }
    levelUp() {
        this.#level += 1
        this.#health += 10
        return `${this.name} leveled up to level ${this.#level}!`
    }
    isFainted() {
        if (this.#health <= 0) {
            return true
        } else {
            return false
        }
    }
    attack(targetPokemon) {
        const damage = 10 * this.#level
        targetPokemon.#health -= damage
        return `${this.name} attacked ${targetPokemon.name}!`
    }
    // static getTotalPokemon() {

    // }
    // static findByName(name) {

    // }
}

// TEST YOUR CODE HERE


// DO NOT REMOVE
module.exports = { Pokemon };
